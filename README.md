# ViperCore UAE Website

Marketing site and backend for the ViperCore POS SaaS (viper-core.com). Serves the public marketing pages, streams POS installer downloads out of Cloudflare R2, and hosts a Cloudflare Worker that both POS apps ([`ViperCoreUAERestaurant`](../ViperCoreUAERestaurant), [`ViperCoreUAERETAIL`](../ViperCoreUAERETAIL)) call for tenant activation, subscription status, admin password recovery, and update checks.

## Stack

- **Website**: Next.js 15 (App Router, `src/app/`), React 19, TypeScript, Tailwind CSS. `next.config.js` sets `output: 'standalone'`.
- **Worker**: Cloudflare Worker, plain TypeScript with zero runtime dependencies (`worker/src/index.ts`), deployed with Wrangler.
- **Database**: Cloudflare D1 (SQLite at the edge) — see [D1 topology](#d1-topology-and-a-known-caveat) below, this is important to read before provisioning a new environment.
- **Storage**: Cloudflare R2 (S3-compatible) holds the POS installer binaries; the website reads them via `@aws-sdk/client-s3`.

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values — **do not commit `.env.local`** (it's gitignored). Variable names and purpose (see `.env.example` for the canonical list; values are never printed here):

| Variable | Used by | Purpose |
|---|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | `scripts/seed-release.mjs`, `/api/latest-release` | Cloudflare account ID — builds the D1 REST API URL and the R2 S3-endpoint hostname |
| `CLOUDFLARE_API_TOKEN` | same | Bearer token for direct Cloudflare D1 REST API calls |
| `D1_DATABASE_ID` | `scripts/seed-release.mjs` (default fallback) | The "main" D1 database ID — same physical database the Worker binds as `DB` in `worker/wrangler.toml` |
| `D1_DATABASE_ID_RESTAURANT` | `/api/latest-release?app=restaurant` | D1 database ID queried for the restaurant edition's latest release |
| `D1_DATABASE_ID_RETAIL` | `/api/latest-release?app=retail` | D1 database ID queried for the retail edition's latest release |
| `R2_ACCOUNT_ID` | download routes | Cloudflare account ID, builds the R2 S3-compatible endpoint |
| `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` | download routes | R2 S3 API credentials |
| `R2_BUCKET_NAME_RESTAURANT` | `/api/download/restaurant/[filename]` | R2 bucket for restaurant installers (default `vipercore-releases-uae-restaurant`) |
| `R2_BUCKET_NAME_RETAIL` | `/api/download/retail/[filename]` | R2 bucket for retail installers (default `vipercore-releases-uae-retail`) |
| `NEXT_PUBLIC_SITE_URL` | site-wide | Public site origin, used to build absolute download URLs |

The worker has no `.env` of its own — its configuration (D1 binding, `ALLOWED_ORIGIN` CORS var) lives entirely in `worker/wrangler.toml`, and its secrets (if any are added later) would be managed with `wrangler secret put`.

Note: `src/app/api/download/releases/[filename]/route.ts` reads an `R2_BUCKET_NAME` env var (default `"vipercore-releases"`) that is **not** listed in `.env.example` — a third, undocumented bucket variable. Add it there if this legacy/generic download route is still in use.

## Dev / build

```bash
npm install
npm run dev      # next dev — local dev server
npm run build    # next build — standalone output
npm start         # next start — serve the production build
npm run lint      # next lint
```

There is no automated deploy for the website — `.github/workflows/ci.yml` only runs `npm ci`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` (plus a typecheck of `worker/`) on push/PR to `main`/`master`. **Deployment is manual**: build with `npm run build` and run the resulting standalone server yourself (e.g. `node .next/standalone/server.js`, or `npm start`), on whatever host/process manager you use.

## Worker dev / deploy

```bash
cd worker
npm install
npm run dev       # wrangler dev — local worker with D1 binding
npm run deploy    # wrangler deploy — publishes to Cloudflare
```

The worker exposes exactly four POST routes (see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) and the worker source `worker/src/index.ts`): `/initialize-tenant`, `/check-update`, `/subscription-status`, `/admin-reset-password-self`. Password/PIN hashing uses PBKDF2-SHA256 with 100,000 iterations; `admin-reset-password-self` has a per-account lockout (5 failed attempts → 15-minute lock, stored in `tenant_users.failed_reset_attempts`/`reset_locked_until`).

## D1 topology (and a known caveat)

There is exactly **one D1 database with a real Cloudflare binding**: `vipercore-releases-uae` (`database_id = 5a3bde03-329c-4704-897b-2bc86cf07faa`), bound as `DB` in `worker/wrangler.toml`. The Worker (all four routes) and `scripts/seed-release.mjs` (whose hardcoded default `D1_DATABASE_ID` matches this same ID) both operate against this one physical database, which holds the full multi-tenant schema (`activation_keys`, `tenants`, `tenant_users`, `tenant_devices`, `tenant_subscriptions`, `update_audit_log`, `app_releases` — see `schema-full.sql`).

Separately, the Next.js route `src/app/api/latest-release/route.ts` **bypasses the Worker entirely** and calls the Cloudflare D1 REST API directly, selecting between two *different* env vars — `D1_DATABASE_ID_RESTAURANT` and `D1_DATABASE_ID_RETAIL` — based on a `?app=` query parameter.

**This is an unreconciled inconsistency, not an intentional multi-database design** — it needs verification/cleanup before onboarding a new environment:

- It is not verifiable from code alone whether `D1_DATABASE_ID_RESTAURANT`/`D1_DATABASE_ID_RETAIL` are meant to point at two *separate* physical D1 databases, or whether both should simply equal the one real database (`vipercore-releases-uae`) that the Worker binds.
- `.env.example`'s placeholder values (`your-restaurant-d1-database-id`, `your-retail-d1-database-id`, distinct from `your-main-d1-database-id`) suggest the original intent was two separate per-edition databases.
- But `scripts/seed-d1.sql` seeds **one unified schema** (with `RC-` and `RT-` prefixed rows for both editions coexisting in the same tables) — which only makes sense if `/api/latest-release`'s two env vars, in practice, both resolve to the same physical database as the Worker's.
- The seed data itself contains a further inconsistency: `tenant_users` rows in `seed-d1.sql` use bcrypt-style (`$2a$12$...`) placeholder hashes, while the Worker's real password/PIN verification expects its own `pbkdf2$SHA-256$100000$...` format.

**Before onboarding a new tenant environment or standing up staging**, confirm and document: (1) how many physical D1 databases actually exist, (2) which env vars point at which one, and (3) whether `/api/latest-release` should be rewritten to call the Worker instead of duplicating direct D1 REST API access. See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md#known-issues--the-three-database-caveat) for the deploy-time implications.

## Project layout

```
src/
  app/
    layout.tsx, page.tsx, globals.css
    download/page.tsx, privacy/page.tsx, terms/page.tsx
    api/
      latest-release/route.ts              # direct D1 REST API call, per-edition (see caveat above)
      download/
        releases/[filename]/route.ts        # generic/legacy R2 download (R2_BUCKET_NAME)
        restaurant/[filename]/route.ts       # R2_BUCKET_NAME_RESTAURANT
        retail/[filename]/route.ts           # R2_BUCKET_NAME_RETAIL
  components/                                # Hero, Features, Pricing, FAQ, Navbar, Footer, etc.
worker/
  src/index.ts                                # the 4-route Cloudflare Worker
  migrations/0001_auth_throttle.sql           # manual one-time D1 patch (see docs/DEPLOYMENT.md)
  wrangler.toml                               # D1 binding + ALLOWED_ORIGIN var
scripts/
  seed-d1.sql                                  # demo tenants/keys/releases for both editions
  seed-release.mjs                             # CLI to insert one app_releases row via D1 REST API
schema.sql          # app_releases table only
schema-full.sql      # full multi-tenant schema
```

## Documentation

- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — step-by-step deploy runbook, D1 migrations, R2 upload, and the known D1-topology issue in full
