#!/usr/bin/env node
/**
 * Seed a release into D1.
 *
 * Usage:
 *   node scripts/seed-release.mjs --version 1.0.0 --file ViperCore-1.0.0.exe --sha256 abc123 --size 52428800
 *
 * Env vars: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN, D1_DATABASE_ID
 * Or pass them via CLI flags.
 */

const args = process.argv.slice(2);
function getArg(name) {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 ? args[idx + 1] : undefined;
}

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || "28ee01294f61c46365e899cbcc189632";
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const DB_ID = process.env.D1_DATABASE_ID || "5a3bde03-329c-4704-897b-2bc86cf07faa";

const version = getArg("version");
const fileName = getArg("file");
const sha256 = getArg("sha256") || null;
const fileSize = getArg("size") ? Number(getArg("size")) : null;
const releaseNotes = getArg("notes") || null;
const mandatory = getArg("mandatory") === "true" ? 1 : 0;
const channel = getArg("channel") || "stable";
const platform = getArg("platform") || "win32";
const arch = getArg("arch") || "x64";
const downloadUrl = getArg("url") || null;

if (!API_TOKEN) {
  console.error("Missing CLOUDFLARE_API_TOKEN env var");
  process.exit(1);
}
if (!version || !fileName) {
  console.error("Usage: node seed-release.mjs --version X.Y.Z --file filename.exe");
  process.exit(1);
}

async function main() {
  const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/d1/database/${DB_ID}/query`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sql: `INSERT INTO app_releases (channel, platform, arch, version, file_name, sha256, release_notes, mandatory, file_size, download_url, active, published_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, datetime('now'))`,
      params: [channel, platform, arch, version, fileName, sha256, releaseNotes, mandatory, fileSize, downloadUrl],
    }),
  });

  const data = await res.json();
  if (!data.success) {
    console.error("Failed:", data.errors);
    process.exit(1);
  }

  console.log(`Release ${version} (${fileName}) inserted into D1.`);
}

main();
