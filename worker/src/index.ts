/**
 * ViperCore Cloudflare Worker
 * Replaces Supabase Edge Functions for the POS app.
 *
 * Routes:
 *   POST /initialize-tenant
 *   POST /check-update
 *   POST /subscription-status
 *   POST /admin-reset-password-self
 */

interface Env {
  DB: D1Database;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

// ─── Crypto helpers (PBKDF2-SHA256) ──────────────────────────────────────────

const HASH_PREFIX = "pbkdf2";
const HASH_ALGO = "SHA-256";
const HASH_ITERATIONS = 100_000;
const HASH_BYTES = 32;

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function fromBase64(input: string): Uint8Array {
  const binary = atob(input);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function safeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function derive(secret: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: HASH_ALGO, salt, iterations },
    keyMaterial,
    HASH_BYTES * 8
  );
  return new Uint8Array(bits);
}

async function hashSecret(secret: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const digest = await derive(secret, salt, HASH_ITERATIONS);
  return `${HASH_PREFIX}$${HASH_ALGO}$${HASH_ITERATIONS}$${toBase64(salt)}$${toBase64(digest)}`;
}

async function verifySecret(secret: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 5) return false;
  const [prefix, algo, iterRaw, saltB64, hashB64] = parts;
  if (prefix !== HASH_PREFIX || algo !== HASH_ALGO) return false;
  const iterations = Number(iterRaw);
  if (!Number.isFinite(iterations) || iterations < 50_000) return false;
  const salt = fromBase64(saltB64);
  const expected = fromBase64(hashB64);
  const actual = await derive(secret, salt, iterations);
  return safeEqual(actual, expected);
}

function isValidPin(pin: string): boolean {
  return /^\d{4,8}$/.test(pin);
}

function isValidActivationKey(key: string): boolean {
  return /^[A-Z0-9]{5}(?:-[A-Z0-9]{5}){4}$/.test(key.trim().toUpperCase());
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}

// ─── Route: initialize-tenant ────────────────────────────────────────────────

async function initializeTenant(db: D1Database, body: Record<string, unknown>) {
  const activationKey = String(body.activationKey || "").trim().toUpperCase();
  const tenantId = String(body.tenantId || "").trim();
  const tenantName = String(body.tenantName || "").trim();
  const tenantLocation = String(body.tenantLocation || "").trim();
  const contactName = String(body.contactName || "").trim();
  const contactPhone = String(body.contactPhone || "").trim();
  const contactEmail = String(body.contactEmail || "").trim();
  const contactAddress = String(body.contactAddress || "").trim();
  const appInstanceId = String(body.appInstanceId || "").trim();
  const appVersion = String(body.appVersion || "").trim() || "unknown";
  const platform = String(body.platform || "").trim() || "unknown";
  const arch = String(body.arch || "").trim() || "unknown";
  const masterPin = String(body.masterPin || "").trim();
  const createSubscription = Boolean(body.createSubscription);
  const adminName = String(body.adminName || "").trim();
  const adminUsername = String(body.adminUsername || "").trim().toLowerCase();
  const adminPassword = String(body.adminPassword || "");

  if (!isValidActivationKey(activationKey)) {
    return json({ success: false, message: "Invalid activation key format" }, 400);
  }
  if (!tenantId || !tenantName || !tenantLocation || !contactName || !contactPhone) {
    return json({ success: false, message: "Tenant and contact details are required" }, 400);
  }
  if (!adminName || !adminUsername || adminPassword.length < 6) {
    return json({ success: false, message: "Admin details are invalid" }, 400);
  }
  if (!appInstanceId) {
    return json({ success: false, message: "App installation identity is required" }, 400);
  }
  if (!isValidPin(masterPin)) {
    return json({ success: false, message: "Master PIN must be 4-8 digits" }, 400);
  }

  // Reserve activation key
  const keyResult = await db
    .prepare("UPDATE activation_keys SET status = 'reserved', assigned_at = datetime('now') WHERE key_code = ? AND status = 'available' RETURNING id, key_code")
    .bind(activationKey)
    .first<{ id: number; key_code: string }>();

  if (!keyResult) {
    return json({ success: false, message: "Activation key is invalid or already used" }, 409);
  }

  const masterPinHash = await hashSecret(masterPin);
  const adminPasswordHash = await hashSecret(adminPassword);

  // Create tenant
  const tenantResult = await db
    .prepare(
      `INSERT INTO tenants (tenant_id, tenant_name, tenant_location, contact_name, contact_phone, contact_email, contact_address, master_pin_hash, activation_key_id, activation_status, activated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', datetime('now'))
       RETURNING id, tenant_id, tenant_name, tenant_location`
    )
    .bind(tenantId, tenantName, tenantLocation, contactName, contactPhone, contactEmail || null, contactAddress || null, masterPinHash, keyResult.id)
    .first<{ id: number; tenant_id: string; tenant_name: string; tenant_location: string }>();

  if (!tenantResult) {
    await db.prepare("UPDATE activation_keys SET status = 'available', assigned_at = NULL WHERE id = ?").bind(keyResult.id).run();
    return json({ success: false, message: "Failed to create tenant" }, 500);
  }

  // Create admin user
  const adminResult = await db
    .prepare(
      `INSERT INTO tenant_users (tenant_id, user_type, full_name, username, password_hash, pin_hash, login_method_preference, active)
       VALUES (?, 'master_admin', ?, ?, ?, ?, 'both', 1)
       RETURNING id, full_name, username, user_type`
    )
    .bind(tenantResult.id, adminName, adminUsername, adminPasswordHash, masterPinHash)
    .first<{ id: number; full_name: string; username: string; user_type: string }>();

  if (!adminResult) {
    await db.prepare("DELETE FROM tenants WHERE id = ?").bind(tenantResult.id).run();
    await db.prepare("UPDATE activation_keys SET status = 'available', assigned_at = NULL WHERE id = ?").bind(keyResult.id).run();
    return json({ success: false, message: "Failed to create admin account" }, 500);
  }

  // Register device
  await db
    .prepare(
      `INSERT INTO tenant_devices (tenant_id, app_instance_id, platform, arch, app_version, status, first_registered_at, last_seen_at)
       VALUES (?, ?, ?, ?, ?, 'active', datetime('now'), datetime('now'))
       ON CONFLICT(tenant_id, app_instance_id) DO UPDATE SET
         last_seen_at = datetime('now'), app_version = excluded.app_version, status = 'active'`
    )
    .bind(tenantResult.id, appInstanceId, platform, arch, appVersion)
    .run();

  // Optional subscription
  if (createSubscription) {
    await db
      .prepare(
        `INSERT INTO tenant_subscriptions (tenant_id, plan_name, status, starts_at, expires_at, notes)
         VALUES (?, 'annual-addon', 'active', datetime('now'), datetime('now', '+1 year'), 'Optional subscription add-on selected during initial setup')
         ON CONFLICT(tenant_id) DO UPDATE SET plan_name = 'annual-addon', status = 'active', starts_at = datetime('now'), expires_at = datetime('now', '+1 year')`
      )
      .bind(tenantResult.id)
      .run();
  }

  // Finalize activation key
  await db
    .prepare("UPDATE activation_keys SET status = 'used', used_tenant_id = ?, used_at = datetime('now') WHERE id = ?")
    .bind(tenantResult.id, keyResult.id)
    .run();

  return json({ success: true, tenant: tenantResult, adminUser: adminResult });
}

// ─── Route: check-update ─────────────────────────────────────────────────────

function compareVersions(left: string, right: string): number {
  const l = String(left || "0").split(".").map(Number);
  const r = String(right || "0").split(".").map(Number);
  const len = Math.max(l.length, r.length);
  for (let i = 0; i < len; i++) {
    const a = l[i] || 0;
    const b = r[i] || 0;
    if (a > b) return 1;
    if (a < b) return -1;
  }
  return 0;
}

function rolloutBucket(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 100;
}

async function checkUpdate(db: D1Database, body: Record<string, unknown>) {
  const tenantId = String(body.tenantId || "").trim();
  const appInstanceId = String(body.appInstanceId || "").trim();
  const currentVersion = String(body.currentVersion || "0.0.0").trim();
  const platform = String(body.platform || "").trim() || "win32";
  const arch = String(body.arch || "").trim() || "x64";

  if (!tenantId || !appInstanceId) {
    return json({ success: false, message: "Tenant and installation identity are required" }, 400);
  }

  // Validate tenant
  const tenant = await db
    .prepare("SELECT id, tenant_id, activation_status FROM tenants WHERE tenant_id = ?")
    .bind(tenantId)
    .first<{ id: number; tenant_id: string; activation_status: string }>();

  if (!tenant) return json({ success: false, message: "Tenant not found" }, 404);
  if (tenant.activation_status !== "active") return json({ success: false, message: "Tenant is not active" }, 403);

  // Expire past-due subscriptions
  await db
    .prepare("UPDATE tenant_subscriptions SET status = 'expired' WHERE tenant_id = ? AND status IN ('active', 'trial') AND expires_at IS NOT NULL AND expires_at < datetime('now')")
    .bind(tenant.id)
    .run();

  // Check subscription
  const subscription = await db
    .prepare("SELECT status, expires_at, grace_until, plan_name FROM tenant_subscriptions WHERE tenant_id = ?")
    .bind(tenant.id)
    .first<{ status: string; expires_at: string | null; grace_until: string | null; plan_name: string | null }>();

  let isSubscribed = false;
  if (subscription) {
    const expiresAt = subscription.expires_at ? new Date(subscription.expires_at).getTime() : null;
    const graceUntil = subscription.grace_until ? new Date(subscription.grace_until).getTime() : null;
    const now = Date.now();
    const allowed =
      subscription.status === "active" ||
      subscription.status === "trial" ||
      subscription.status === "lifetime" ||
      (subscription.status === "past_due" && graceUntil !== null && graceUntil >= now);
    const notExpired = expiresAt === null || expiresAt >= now;
    if (!allowed || !notExpired) return json({ success: false, message: "Subscription is not active" }, 403);
    isSubscribed = subscription.status === "active" || subscription.status === "trial" || subscription.status === "lifetime";
  }

  // Validate device
  const device = await db
    .prepare("SELECT id, status FROM tenant_devices WHERE tenant_id = ? AND app_instance_id = ?")
    .bind(tenant.id, appInstanceId)
    .first<{ id: number; status: string }>();

  if (!device) return json({ success: false, message: "This installation is not registered" }, 403);
  if (device.status !== "active") return json({ success: false, message: "This installation has been revoked" }, 403);

  // Update last seen
  await db
    .prepare("UPDATE tenant_devices SET last_seen_at = datetime('now'), app_version = ? WHERE id = ?")
    .bind(String(body.appVersion || currentVersion).trim() || currentVersion, device.id)
    .run();

  // Determine channel
  let effectiveChannel = "stable";
  if (isSubscribed) {
    const premiumRelease = await db
      .prepare("SELECT id FROM app_releases WHERE channel = 'premium' AND platform = ? AND arch = ? AND active = 1 LIMIT 1")
      .bind(platform, arch)
      .first();
    if (premiumRelease) effectiveChannel = "premium";
  }

  // Fetch latest release
  const release = await db
    .prepare(
      `SELECT id, channel, version, file_name, sha256, release_notes, mandatory, file_size, download_url, rollout_percent
       FROM app_releases
       WHERE channel = ? AND platform = ? AND arch = ? AND active = 1
       ORDER BY published_at DESC LIMIT 1`
    )
    .bind(effectiveChannel, platform, arch)
    .first<{
      id: number;
      channel: string;
      version: string;
      file_name: string;
      sha256: string | null;
      release_notes: string | null;
      mandatory: number;
      file_size: number | null;
      download_url: string | null;
      rollout_percent: number;
    }>();

  if (!release) {
    await db
      .prepare(
        `INSERT INTO update_audit_log (tenant_id, app_instance_id, current_version, target_version, channel, platform, arch, action, reason)
         VALUES (?, ?, ?, NULL, ?, ?, ?, 'no_update', 'No release configured')`
      )
      .bind(tenant.id, appInstanceId, currentVersion, effectiveChannel, platform, arch)
      .run();

    return json({
      success: true,
      updateAvailable: false,
      message: "No release is configured for this platform yet",
      currentVersion,
      latestVersion: null,
      effectiveChannel,
      isSubscribed,
    });
  }

  const shouldRollout = (release.rollout_percent || 100) >= rolloutBucket(`${tenantId}:${appInstanceId}:${release.version}`);
  const updateAvailable = compareVersions(currentVersion, release.version) < 0;
  const downloadAllowed = shouldRollout || release.mandatory;

  if (!downloadAllowed || !updateAvailable) {
    await db
      .prepare(
        `INSERT INTO update_audit_log (tenant_id, app_instance_id, current_version, target_version, channel, platform, arch, action, reason)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        tenant.id, appInstanceId, currentVersion, release.version,
        effectiveChannel, platform, arch,
        downloadAllowed ? "no_update" : "denied",
        downloadAllowed ? "Already on latest" : "Not in rollout bucket"
      )
      .run();

    return json({
      success: true,
      updateAvailable: false,
      message: downloadAllowed ? "You are already on the latest version" : "Update not rolled out to this installation",
      currentVersion,
      latestVersion: release.version,
      effectiveChannel,
      isSubscribed,
    });
  }

  const downloadUrl = release.download_url || null;

  await db
    .prepare(
      `INSERT INTO update_audit_log (tenant_id, app_instance_id, current_version, target_version, channel, platform, arch, action, reason)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'allowed', 'Update approved')`
    )
    .bind(tenant.id, appInstanceId, currentVersion, release.version, effectiveChannel, platform, arch)
    .run();

  return json({
    success: true,
    updateAvailable: true,
    currentVersion,
    latestVersion: release.version,
    channel: release.channel,
    effectiveChannel,
    isSubscribed,
    releaseNotes: release.release_notes,
    mandatory: Boolean(release.mandatory),
    downloadUrl,
    fileSize: release.file_size,
    fileName: release.file_name,
    sha256: release.sha256,
    message: "Update available",
  });
}

// ─── Route: subscription-status ──────────────────────────────────────────────

async function subscriptionStatus(db: D1Database, body: Record<string, unknown>) {
  const tenantId = String(body.tenantId || "").trim();
  if (!tenantId) return json({ success: false, message: "tenantId is required" }, 400);

  const tenant = await db
    .prepare("SELECT id, tenant_id, activation_status FROM tenants WHERE tenant_id = ?")
    .bind(tenantId)
    .first<{ id: number; tenant_id: string; activation_status: string }>();

  if (!tenant || tenant.activation_status !== "active") {
    return json({ success: false, message: "Tenant not active" }, 403);
  }

  // Expire past-due
  await db
    .prepare("UPDATE tenant_subscriptions SET status = 'expired' WHERE tenant_id = ? AND status IN ('active', 'trial') AND expires_at IS NOT NULL AND expires_at < datetime('now')")
    .bind(tenant.id)
    .run();

  const sub = await db
    .prepare("SELECT plan_name, status, starts_at, expires_at, grace_until FROM tenant_subscriptions WHERE tenant_id = ?")
    .bind(tenant.id)
    .first<{ plan_name: string | null; status: string; starts_at: string | null; expires_at: string | null; grace_until: string | null }>();

  if (!sub) {
    return json({
      success: true,
      subscription: null,
      message: "No subscription (free tier)",
    });
  }

  return json({
    success: true,
    subscription: {
      planName: sub.plan_name,
      status: sub.status,
      startsAt: sub.starts_at,
      expiresAt: sub.expires_at,
      graceUntil: sub.grace_until,
      hasExpiry: Boolean(sub.expires_at),
      remainingDays: sub.expires_at
        ? Math.max(0, Math.ceil((new Date(sub.expires_at).getTime() - Date.now()) / 86400000))
        : null,
    },
  });
}

// ─── Route: admin-reset-password-self ────────────────────────────────────────

async function adminResetPasswordSelf(db: D1Database, body: Record<string, unknown>) {
  const tenantId = String(body.tenantId || "").trim();
  const adminUsername = String(body.adminUsername || "").trim().toLowerCase();
  const masterPin = String(body.masterPin || "").trim();
  const newPassword = String(body.newPassword || "");

  if (!tenantId || !adminUsername || !masterPin || newPassword.length < 6) {
    return json({ success: false, message: "All fields are required (password min 6 chars)" }, 400);
  }

  const tenant = await db
    .prepare("SELECT id FROM tenants WHERE tenant_id = ? AND activation_status = 'active'")
    .bind(tenantId)
    .first<{ id: number }>();

  if (!tenant) return json({ success: false, message: "Tenant not active" }, 403);

  // Verify admin user exists
  const user = await db
    .prepare("SELECT id, pin_hash FROM tenant_users WHERE tenant_id = ? AND username = ? AND user_type = 'master_admin' AND active = 1")
    .bind(tenant.id, adminUsername)
    .first<{ id: number; pin_hash: string }>();

  if (!user) return json({ success: false, message: "Admin user not found" }, 404);

  // Verify master PIN
  const pinValid = await verifySecret(masterPin, user.pin_hash);
  if (!pinValid) return json({ success: false, message: "Invalid master PIN" }, 401);

  // Update password
  const newHash = await hashSecret(newPassword);
  await db
    .prepare("UPDATE tenant_users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?")
    .bind(newHash, user.id)
    .run();

  return json({ success: true, message: "Password recovered successfully." });
}

// ─── Main handler ────────────────────────────────────────────────────────────

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response("ok", { headers: CORS_HEADERS });
    }

    if (request.method !== "POST") {
      return json({ success: false, message: "Method not allowed" }, 405);
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/+/, "");

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return json({ success: false, message: "Invalid JSON body" }, 400);
    }

    try {
      switch (path) {
        case "initialize-tenant":
          return await initializeTenant(env.DB, body);
        case "check-update":
          return await checkUpdate(env.DB, body);
        case "subscription-status":
          return await subscriptionStatus(env.DB, body);
        case "admin-reset-password-self":
          return await adminResetPasswordSelf(env.DB, body);
        default:
          return json({ success: false, message: "Not found" }, 404);
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unexpected error";
      return json({ success: false, message }, 500);
    }
  },
};
