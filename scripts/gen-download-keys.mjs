#!/usr/bin/env node
/**
 * Generate download keys and insert them into an edition's D1 database.
 * A download key gates who may download the installer from the website and
 * encodes which edition + version it serves. Hand the printed key(s) to a
 * customer alongside their (separate) activation key.
 *
 * Usage:
 *   node scripts/gen-download-keys.mjs --product restaurant --version 1.0.1 --count 5
 *   node scripts/gen-download-keys.mjs --product retail --latest --count 1 --notes "Al Baik"
 *
 * Flags:
 *   --product  restaurant | retail   (required; also selects the edition DB)
 *   --version  X.Y.Z                 (pin to a version; omit or --latest for "always latest")
 *   --latest                         (serve the latest active release; same as omitting --version)
 *   --count    N                     (default 1)
 *   --notes    "text"                (optional label stored on each key)
 *   --database-id ID                 (override the edition DB id)
 *
 * Env: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN
 */
import { randomInt } from "node:crypto";

const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 ? args[i + 1] : undefined;
};
const hasFlag = (name) => args.includes(`--${name}`);

// Edition DB ids (from worker/wrangler.toml — not secret). Override with --database-id.
const EDITION_DB = {
  restaurant: "f63870ed-3a5e-45ca-92aa-33e7274cd51c",
  retail: "bdc73627-e2a7-42b2-a45b-a211c0d753fd",
};

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const product = (getArg("product") || "").toLowerCase();
const version = hasFlag("latest") ? null : getArg("version") || null;
const count = Math.max(1, Number(getArg("count") || 1));
const notes = getArg("notes") || null;
const dbId = getArg("database-id") || EDITION_DB[product];

if (!ACCOUNT_ID || !API_TOKEN) {
  console.error("Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN.");
  process.exit(1);
}
if (product !== "restaurant" && product !== "retail") {
  console.error("--product must be 'restaurant' or 'retail'.");
  process.exit(1);
}
if (!dbId) {
  console.error(`No database id for product '${product}'. Pass --database-id.`);
  process.exit(1);
}

// Unambiguous charset for hand-typed keys (no 0/O, 1/I).
const CHARSET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function group(n = 5) {
  let s = "";
  for (let i = 0; i < n; i++) s += CHARSET[randomInt(CHARSET.length)];
  return s;
}
function makeKey() {
  // Recognisable download-key shape: DL + four random groups (5x5, like activation keys).
  return ["DL" + group(3), group(), group(), group(), group()].join("-");
}

async function d1(sql, params) {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/d1/database/${dbId}/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${API_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({ sql, params }),
    }
  );
  return res.json();
}

async function main() {
  const keys = Array.from({ length: count }, makeKey);
  const valuesSql = keys.map(() => "(?, ?, ?, 'active', ?)").join(", ");
  const params = keys.flatMap((k) => [k, product, version, notes]);
  const data = await d1(
    `INSERT INTO download_keys (key_code, product, version, status, notes) VALUES ${valuesSql}`,
    params
  );
  if (!data.success) {
    console.error("Failed:", JSON.stringify(data.errors || data));
    process.exit(1);
  }
  console.log(`\nGenerated ${count} download key(s) for ${product} @ ${version || "latest"}:\n`);
  for (const k of keys) console.log("  " + k);
  console.log("\nGive these to customers to download the app. Activation keys are separate.");
}

main();
