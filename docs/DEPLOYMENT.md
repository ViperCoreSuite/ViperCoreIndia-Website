# Deployment runbook

`.github/workflows/ci.yml` only validates (typecheck, lint, build the website;
typecheck the worker) on push/PR to `main`/`master`. It does **not** deploy.
Every step below is a manual operation.

## 1. Website (Next.js, static export)

```bash
npm install
npm run build     # next build, next.config.js sets output: 'export' -> emits out/
```

The build produces a **fully static site in `out/`**. There is no Node server and
no API route in this repo; everything dynamic lives in the Worker (step 2).

Deploy `out/` to **Cloudflare Pages**:

- Build command: `npm run build`
- Output directory: `out`
- Node version: 22 (matches CI)

`npm start` (`next start`) does **not** work with `output: 'export'`. To preview
the build locally, serve `out/` with any static file server.

Only two environment variables affect the site, and both are baked in at build
time (they are `NEXT_PUBLIC_*`, so they must be set on the Pages project, not at
runtime):

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://viper-core.com` | `metadataBase` for OG/canonical URLs |
| `NEXT_PUBLIC_WORKER_URL` | the production worker URL | Worker origin the `/download` page calls |

No D1 or R2 credentials are needed to build or serve the site. If you are
changing either default, set it on the Pages project and rebuild; changing it
after the fact has no effect on an already-built `out/`.

**If you add a new origin** (a preview deployment, a staging domain), add it to
the Worker's `ALLOWED_ORIGIN` allowlist in `worker/wrangler.toml` and redeploy
the Worker, or the download page's fetches will fail CORS.

## 2. Cloudflare Worker

```bash
cd worker
npm install
npm run deploy    # wrangler deploy
```

This publishes `worker/src/index.ts` using the bindings in `worker/wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB_RESTAURANT"
database_name = "vipercore-releases-uae-restaurant"
database_id = "f63870ed-3a5e-45ca-92aa-33e7274cd51c"

[[d1_databases]]
binding = "DB_RETAIL"
database_name = "vipercore-releases-uae-retail"
database_id = "bdc73627-e2a7-42b2-a45b-a211c0d753fd"

[[r2_buckets]]
binding = "R2_RESTAURANT"
bucket_name = "vipercore-releases-uae-restaurant"

[[r2_buckets]]
binding = "R2_RETAIL"
bucket_name = "vipercore-releases-uae-retail"

[vars]
ALLOWED_ORIGIN = "https://viper-core.com,https://vipercore-site.pages.dev"
```

No Cloudflare secrets need `wrangler secret put` today; the Worker's entire
configuration is these bindings plus the `ALLOWED_ORIGIN` CORS var, all plain
non-secret values. `ALLOWED_ORIGIN` is a comma-separated allowlist and the Worker
reflects a matching caller Origin; it falls back to `*` in code if unset, so
removing it will not hard-break the Worker, but it should stay pinned to the real
site origins in normal operation.

Before running `wrangler deploy`, confirm you are authenticated with an account
that has access to **both** edition databases and **both** R2 buckets.

Local dev: `npm run dev` (`wrangler dev`) runs the Worker locally against the same
bindings. Wrangler will prompt for remote D1 vs. a local simulation depending on
flags.

### Routes

| Method | Path | Notes |
|---|---|---|
| GET | `/latest-release?product=restaurant\|retail` | release metadata |
| GET | `/download/:product/:filename` | installer, streamed from that edition's R2 bucket |
| POST | `/initialize-tenant` | edition-scoped |
| POST | `/check-update` | edition-scoped |
| POST | `/subscription-status` | edition-scoped |
| POST | `/admin-reset-password-self` | edition-scoped, per-account lockout |

Every POST is edition-scoped: the body's `product` field (`restaurant` |
`retail`) selects the D1 binding via `selectDb`. A missing or unknown product is
a 400, not a fallback.

## 3. D1 migrations

D1 schema changes are applied manually with `wrangler d1 execute`. There is no
migration runner wired into deploy. **Run each of these against both edition
databases.**

- **Fresh database bootstrap**: apply `schema-full.sql` (repo root) to create the
  full multi-tenant schema (`activation_keys`, `tenants`, `tenant_users`,
  `tenant_devices`, `tenant_subscriptions`, `update_audit_log`, `app_releases`).
  A database built from this file already includes the throttle columns below.
- **Existing/already-provisioned databases**: apply the one-off patches in
  `worker/migrations/`:

  ```bash
  npx wrangler d1 execute vipercore-releases-uae-restaurant \
    --file=./worker/migrations/0001_auth_throttle.sql --remote
  npx wrangler d1 execute vipercore-releases-uae-retail \
    --file=./worker/migrations/0001_auth_throttle.sql --remote
  ```

  `0001_auth_throttle.sql` adds the two columns (`failed_reset_attempts`,
  `reset_locked_until`) backing the `admin-reset-password-self` lockout.
  `0002_app_releases_rollout.sql` follows the same pattern.

  These migrations are **not idempotent**. Re-running one against a database that
  already has the columns fails with "duplicate column name". Run each once, per
  database, and skip any that errors that way.

- Future schema changes should be added to `worker/migrations/` as new,
  sequentially-numbered `.sql` files and applied the same way, to both databases.

## 4. Seed / demo data

```bash
# Demo tenants, activation keys, subscriptions, releases. Per edition:
npx wrangler d1 execute vipercore-releases-uae-restaurant --file=./scripts/seed-d1.sql --remote

# Insert a single real release row (after uploading the installer to R2, step 5):
node scripts/seed-release.mjs --version 1.0.0 --file ViperCore-1.0.0.exe --sha256 <hash> --size <bytes>
```

`scripts/seed-release.mjs` talks to the Cloudflare D1 REST API directly (not
Wrangler), using `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, and
`D1_DATABASE_ID` from the environment. It has hardcoded fallback defaults; set
real env vars rather than relying on them, and **point `D1_DATABASE_ID` at the
edition you are seeding**.

Note: `seed-d1.sql`'s seeded `tenant_users` rows use bcrypt-style
(`$2a$12$…`) placeholder password hashes, not the Worker's real
`pbkdf2$SHA-256$100000$…` format. They exercise schema and relationships but will
not pass the Worker's real login/reset verification. Create live tenants via
`/initialize-tenant`.

## 5. R2 release upload (from the POS repos)

This repo does not upload installers, and since the move to a static site it no
longer proxies them either. The Worker serves them from R2 directly.

Uploads happen in each POS repo's own release workflow
(`ViperCoreUAERestaurant/.github/workflows/release.yml`,
`ViperCoreUAERETAIL/.github/workflows/release.yml`), triggered by pushing a `v*`
tag in that repo:

1. `electron-builder` produces the installer (`ViperCore-Restaurant Setup.exe` /
   `ViperCore-Retail Setup.exe`).
2. The workflow computes SHA256 and file size, then uploads via the AWS CLI
   (S3-compatible API) directly to R2:

   ```bash
   aws s3 cp "dist/<App> Setup.exe" \
     "s3://vipercore-releases-uae-restaurant/releases/ViperCore-Restaurant-setup-<version>.exe" \
     --endpoint-url "https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com" --region auto
   ```

   Retail uses bucket `vipercore-releases-uae-retail` and the
   `ViperCore-Retail-setup-<version>.exe` name. Both buckets use the object-key
   convention `releases/<filename>`, which is what the Worker's
   `GET /download/:product/:filename` route resolves against.
3. **The workflow then registers the release directly in Cloudflare D1**: a raw
   `curl` POST to the D1 HTTP API (`.../d1/database/${D1_DATABASE_ID}/query`),
   inserting a row into `app_releases` (`channel='stable'`, `platform='win32'`,
   `arch='x64'`, version, file name, SHA256, download URL, `mandatory=0`). This is
   the same table the Worker's `/check-update` and `/latest-release` routes read,
   and the same table `scripts/seed-release.mjs` inserts into. A release becomes
   visible to the POS auto-update check as soon as that step succeeds, with no
   action needed in this repo.
4. The POS repo's workflow creates a GitHub Release with the installer attached.

Required secrets in each POS repo (**not** this one): `R2_ACCOUNT_ID`,
`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `SITE_URL`, `CLOUDFLARE_ACCOUNT_ID`,
`D1_DATABASE_ID`, `CLOUDFLARE_API_TOKEN`.

## Database topology: one database per edition

Restaurant and Retail are **separate products**, each with its own D1 database,
activation keys, release line, and R2 bucket. The Worker binds **both** databases
(`DB_RESTAURANT`, `DB_RETAIL`) and routes every request to the correct one by the
`product` field in the request body (`selectDb` in `worker/src/index.ts`). The
desktop apps send `product` on every Worker call (from
`src/main/config/remote.js`, `PRODUCT = 'restaurant' | 'retail'`).

Because each edition has its own database, `app_releases` needs no product
column: a database only ever holds one edition's releases.

The old single "main" database (`vipercore-releases-uae`, `5a3bde03-…`) is no
longer bound and can be retired once you confirm no data needs migrating out of
it. `selectDb` still falls back to a legacy `DB` binding if one is present, but
`wrangler.toml` no longer declares one.

### Per-edition provisioning checklist

Do this for **both** the restaurant and the retail D1 database before onboarding:

1. Apply the schema: `wrangler d1 execute <db> --file=./schema-full.sql --remote`,
   then `--file=./schema.sql --remote`.
2. Apply migrations: `worker/migrations/0001_auth_throttle.sql` and
   `worker/migrations/0002_app_releases_rollout.sql`. Skip either if it errors
   "duplicate column name"; that means it is already applied.
3. Seed activation keys into that edition's database (high-entropy
   `XXXXX-XXXXX-XXXXX-XXXXX-XXXXX` codes, `status='available'`).
4. Confirm `worker/wrangler.toml`'s `database_id` values match that edition's real
   DB (verify names with `wrangler d1 list`), then `cd worker && wrangler deploy`.
5. In each POS repo's GitHub secrets, point `D1_DATABASE_ID` at that edition's
   database.
6. Confirm the R2 bucket exists and is bound (`R2_RESTAURANT` / `R2_RETAIL`), and
   that the Pages origin is in the Worker's `ALLOWED_ORIGIN` allowlist.
