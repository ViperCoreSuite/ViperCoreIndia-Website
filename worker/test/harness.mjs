// Test harness: a minimal D1Database shim backed by node:sqlite (built into
// Node 22), plus helpers to build fresh per-edition databases and drive the
// real worker fetch() handler. This exercises the full licensing/onboarding
// backend without deploying to Cloudflare.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

// node:sqlite is a very new built-in that Vite's resolver doesn't recognise;
// load it through Node's real require to bypass the bundler.
const nodeRequire = createRequire(import.meta.url);
const { DatabaseSync } = nodeRequire('node:sqlite');

const __dirname = dirname(fileURLToPath(import.meta.url));
const siteRoot = join(__dirname, '..', '..');

class D1Prepared {
  constructor(db, sql, params = []) {
    this.db = db;
    this.sql = sql;
    this.params = params;
  }
  bind(...params) {
    return new D1Prepared(this.db, this.sql, params);
  }
  async first() {
    const row = this.db.prepare(this.sql).get(...this.params);
    return row === undefined ? null : row;
  }
  async run() {
    const info = this.db.prepare(this.sql).run(...this.params);
    return { success: true, meta: { changes: info.changes, last_row_id: Number(info.lastInsertRowid) } };
  }
  async all() {
    return { results: this.db.prepare(this.sql).all(...this.params), success: true };
  }
}

class D1Shim {
  constructor(db) {
    this.db = db;
  }
  prepare(sql) {
    return new D1Prepared(this.db, sql);
  }
}

function freshDb() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(join(siteRoot, 'schema-full.sql'), 'utf8'));
  db.exec(readFileSync(join(siteRoot, 'schema.sql'), 'utf8'));
  return db;
}

/** Build a worker Env with independent restaurant + retail databases. */
export function makeEnv() {
  const restaurant = freshDb();
  const retail = freshDb();
  const env = {
    DB_RESTAURANT: new D1Shim(restaurant),
    DB_RETAIL: new D1Shim(retail),
    ALLOWED_ORIGIN: '*',
  };
  return { env, restaurant, retail };
}

/** Seed an available activation key into a raw db handle. */
export function seedKey(db, keyCode) {
  db.prepare("INSERT INTO activation_keys (key_code, status) VALUES (?, 'available')").run(keyCode);
}

/** Seed an active stable release into a raw db handle. */
export function seedRelease(db, { version, mandatory = 0, rollout = 100 }) {
  db.prepare(
    `INSERT INTO app_releases (channel, platform, arch, version, file_name, sha256, mandatory, rollout_percent, download_url, active, published_at)
     VALUES ('stable', 'win32', 'x64', ?, ?, 'abc', ?, ?, ?, 1, datetime('now'))`
  ).run(version, `ViperCore-${version}.exe`, mandatory, rollout, `https://dl/${version}.exe`);
}

/** POST a JSON body to a worker route and return { status, body }. */
export async function post(worker, env, path, payload) {
  const res = await worker.fetch(
    new Request(`https://worker.test/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
    env
  );
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { status: res.status, body };
}

/** A valid initialize-tenant payload for a given product + key. */
export function tenantPayload(product, activationKey, overrides = {}) {
  return {
    product,
    activationKey,
    tenantId: `tenant-${product}-1`,
    tenantName: 'Test Business',
    tenantLocation: 'Dubai',
    contactName: 'Owner',
    contactPhone: '+971500000000',
    contactEmail: 'owner@example.com',
    contactAddress: 'Dubai, UAE',
    appInstanceId: 'device-1',
    appVersion: '1.0.0',
    platform: 'win32',
    arch: 'x64',
    masterPin: '1234',
    adminName: 'Admin User',
    adminUsername: 'admin',
    adminPassword: 'secret123',
    ...overrides,
  };
}
