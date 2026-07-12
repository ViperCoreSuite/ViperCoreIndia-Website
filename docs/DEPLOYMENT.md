# Deployment runbook

There is no CI/CD deploy pipeline for this repo — `.github/workflows/ci.yml` only validates (typecheck, lint, build the website; typecheck the worker) on push/PR. Every step below is a manual operation.

## 1. Website (Next.js)

```bash
npm install
npm run build     # next build — produces .next/standalone (next.config.js sets output: 'standalone')
```

Deploy the standalone output to your host of choice (VM, container, etc.) and run it:

```bash
node .next/standalone/server.js
# or, from the repo, npm start (next start) against the regular build output
```

Set the environment variables listed in the root [`README.md`](../README.md#environment-variables) (`.env.local`, or your host's secret manager / process env) before starting the server — the D1/R2 credentials are required by the API routes (`/api/latest-release`, `/api/download/*`), not by the static marketing pages.

## 2. Cloudflare Worker

```bash
cd worker
npm install
npm run deploy    # wrangler deploy
```

This publishes `worker/src/index.ts` using the binding/config in `worker/wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "vipercore-releases-uae"
database_id = "5a3bde03-329c-4704-897b-2bc86cf07faa"

[vars]
ALLOWED_ORIGIN = "https://viper-core.com"
```

No Cloudflare secrets need to be set via `wrangler secret put` today — the worker's only configuration is the D1 binding and the `ALLOWED_ORIGIN` CORS var (both plain, non-secret values in `wrangler.toml`). Confirm you're deploying with an account/token that has access to the `vipercore-releases-uae` D1 database before running `wrangler deploy`.

Local dev: `npm run dev` (`wrangler dev`) runs the worker locally against the same D1 binding (Wrangler will prompt to use the remote D1 database or a local simulation, depending on flags).

## 3. D1 migrations

D1 schema changes are applied manually with `wrangler d1 execute` — there is no migration runner wired into deploy.

- **Fresh database bootstrap**: apply `schema-full.sql` (repo root) to create the full multi-tenant schema (`activation_keys`, `tenants`, `tenant_users`, `tenant_devices`, `tenant_subscriptions`, `update_audit_log`, `app_releases`) — a database built from this file already includes the throttle columns from step below.
- **Existing/already-provisioned databases**: apply the one-off patch `worker/migrations/0001_auth_throttle.sql`, which adds the two columns (`failed_reset_attempts`, `reset_locked_until`) that back the `admin-reset-password-self` lockout:

  ```bash
  npx wrangler d1 execute vipercore-releases-uae \
    --file=./worker/migrations/0001_auth_throttle.sql --remote
  ```

  This migration is **not idempotent** — re-running it against a database that already has these columns fails with "duplicate column name." Only run it once, against a database provisioned before this migration was written.
- There is no other migration file in `worker/migrations/` at this time; future schema changes should be added there as new, sequentially-numbered `.sql` files and applied the same way.

## 4. Seed / demo data

```bash
# Seed demo tenants, activation keys, subscriptions, and releases for both editions:
npx wrangler d1 execute vipercore-releases-uae --file=./scripts/seed-d1.sql --remote

# Insert a single real release row (after uploading the installer to R2 — see step 5):
node scripts/seed-release.mjs --version 1.0.0 --file ViperCore-1.0.0.exe --sha256 <hash> --size <bytes>
```

`scripts/seed-release.mjs` talks to the Cloudflare D1 REST API directly (not Wrangler) using `CLOUDFLARE_ACCOUNT_ID`/`CLOUDFLARE_API_TOKEN`/`D1_DATABASE_ID` from the environment (it has hardcoded fallback defaults matching the production account/database, but you should still set real env vars rather than relying on the fallback). Note `seed-d1.sql`'s seeded `tenant_users` rows use bcrypt-style placeholder password hashes, not the worker's real `pbkdf2$SHA-256$...` format — they're fine for schema/relationship testing but will not pass the worker's real login/reset verification as-is.

## 5. R2 release upload (from the POS repos)

The website does not upload installers — it only reads them. The upload happens in each POS repo's own release workflow (`ViperCoreUAERestaurant/.github/workflows/release.yml`, `ViperCoreUAERETAIL/.github/workflows/release.yml`), triggered by pushing a `v*` tag in that repo:

1. `electron-builder` produces the installer (`ViperCore-Restaurant Setup.exe` / `ViperCore-Retail Setup.exe`).
2. The workflow computes SHA256 and file size, then uploads via the AWS CLI (S3-compatible API) directly to R2:
   ```bash
   aws s3 cp "dist/<App> Setup.exe" \
     "s3://vipercore-releases-uae-restaurant/releases/ViperCore-Restaurant-setup-<version>.exe" \
     --endpoint-url "https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com" --region auto
   ```
   (Retail uses bucket `vipercore-releases-uae-retail` and the `ViperCore-Retail-setup-<version>.exe` name instead.) Both buckets use the object-key convention `releases/<filename>`, matching what this website's `/api/download/restaurant/[filename]` and `/api/download/retail/[filename]` routes expect.
3. **The workflow then registers the release directly in Cloudflare D1** — a raw `curl` POST to the Cloudflare D1 HTTP API (`.../d1/database/${D1_DATABASE_ID}/query`), inserting a row into `app_releases` (`channel='stable'`, `platform='win32'`, `arch='x64'`, version, file name, SHA256, download URL, `mandatory=0`). This is the same `app_releases` table the Worker's `/check-update` route reads from, and the same table `scripts/seed-release.mjs` inserts into from this repo — so a release becomes visible to the POS apps' auto-update check as soon as that workflow step succeeds, without any action needed in this website repo.
4. Finally, the POS repo's workflow creates a GitHub Release with the installer attached.

Required secrets in each POS repo (not this one): `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `SITE_URL`, `CLOUDFLARE_ACCOUNT_ID`, `D1_DATABASE_ID`, `CLOUDFLARE_API_TOKEN`.

## Database topology — one database per edition

Restaurant and Retail are **separate products**, each with its own D1 database, activation keys, release line, and R2 bucket. The Worker binds **both** databases (`DB_RESTAURANT`, `DB_RETAIL` in `worker/wrangler.toml`) and routes every request to the correct one by the `product` field in the request body (`selectDb` in `worker/src/index.ts`). The desktop apps send `product` on every worker call (from `src/main/config/remote.js`, `PRODUCT = 'restaurant' | 'retail'`). The website's `/api/latest-release` already reads the per-edition database by `?app=`.

Because each edition has its own database, `app_releases` needs no product column — a database only ever holds one edition's releases.

**Provisioning checklist for each edition database** (do this for BOTH the restaurant and the retail D1 database before onboarding):

1. Apply the schema: `wrangler d1 execute <db> --file=./schema-full.sql --remote` then `--file=./schema.sql --remote`.
2. Apply migrations: `worker/migrations/0001_auth_throttle.sql` and `worker/migrations/0002_app_releases_rollout.sql` (skip a line if it errors "duplicate column name" — already applied).
3. Seed activation keys into that edition's database (high-entropy `XXXXX-XXXXX-XXXXX-XXXXX-XXXXX` codes, `status='available'`).
4. Confirm `worker/wrangler.toml`'s `database_id` values match this edition's real DB (verify names with `wrangler d1 list`), then `cd worker && wrangler deploy`.
5. In each POS repo's GitHub secrets, point `D1_DATABASE_ID` at that edition's database, and set the site's `D1_DATABASE_ID_RESTAURANT` / `D1_DATABASE_ID_RETAIL` accordingly.

The old single "main" database (`5a3bde03-…`) is no longer bound and can be retired once you confirm no data needs migrating out of it. `scripts/seed-d1.sql`'s demo `tenant_users` rows use bcrypt-style placeholder hashes (not the worker's real `pbkdf2$…` format) — they exercise schema/relationships but won't pass real login; create live tenants via `/initialize-tenant`.
