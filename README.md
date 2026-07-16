# ViperCore UAE Website

Marketing site and licensing backend for the ViperCore POS SaaS (viper-core.com).
Serves the public marketing pages as a **fully static export**, and hosts a
Cloudflare Worker that both POS apps ([`ViperCoreUAERestaurant`](../ViperCoreUAERestaurant),
[`ViperCoreUAERETAIL`](../ViperCoreUAERETAIL)) call for tenant activation,
subscription status, admin password recovery, and update checks. The Worker also
serves release metadata and streams installer downloads straight out of R2.

## Stack

- **Website**: Next.js 15 (App Router, `src/app/`), React 19, TypeScript, Tailwind CSS v3.
  `next.config.js` sets `output: 'export'`, so `npm run build` emits a static site
  to `out/`. There are **no API routes and no Node server** in this repo.
- **Worker**: Cloudflare Worker, plain TypeScript with zero runtime dependencies
  (`worker/src/index.ts`), deployed with Wrangler. All dynamic behaviour lives here.
- **Database**: Cloudflare D1 (SQLite at the edge). **One database per edition**;
  see [Database topology](#database-topology) below.
- **Storage**: Cloudflare R2, one bucket per edition, holding the POS installer
  binaries. The Worker reads them via native R2 bindings.
- **Design system**: see [`design.md`](design.md) and [`tokens.css`](tokens.css).
  Read `design.md` before changing any page. It is the source of truth for
  colour, type, spacing, motion, and component voice.

## Architecture

```
Browser ──► Cloudflare Pages (static `out/`)      the marketing pages
   │
   └──────► Cloudflare Worker (vipercore-worker)  everything dynamic
                 ├── GET  /latest-release?product=…    release metadata
                 ├── GET  /download/:product/:file     installer, streamed from R2
                 ├── POST /initialize-tenant
                 ├── POST /check-update
                 ├── POST /subscription-status
                 └── POST /admin-reset-password-self
                       │
                       ├── D1: DB_RESTAURANT | DB_RETAIL   (by `product`)
                       └── R2: R2_RESTAURANT | R2_RETAIL
```

The site is static, so the browser calls the Worker directly. `/download` is the
only page that talks to it, via `NEXT_PUBLIC_WORKER_URL`.

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values. **Do not commit
`.env.local`**; it is gitignored.

**Used by the website build (2):**

| Variable | Used by | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `src/app/layout.tsx` | Public site origin, used as `metadataBase` for OG/canonical URLs. Defaults to `https://viper-core.com`. |
| `NEXT_PUBLIC_WORKER_URL` | `src/app/download/page.tsx` | Worker origin the download page calls. Defaults to the production worker URL. |

**Used by `scripts/seed-release.mjs` only (3):**

| Variable | Purpose |
|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | Builds the D1 REST API URL |
| `CLOUDFLARE_API_TOKEN` | Bearer token for the D1 REST API |
| `D1_DATABASE_ID` | The edition database to insert the release row into |

The Worker has no `.env`. Its configuration (two D1 bindings, two R2 bindings,
and the `ALLOWED_ORIGIN` CORS var) lives entirely in `worker/wrangler.toml`, and
secrets (if any are added later) would be managed with `wrangler secret put`.

**Not used by this repo.** `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`,
`R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME_*`, `D1_DATABASE_ID_RESTAURANT`, and
`D1_DATABASE_ID_RETAIL` are **no longer read by any code here**. The R2
credentials are needed in the *POS repos'* release workflows (see
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) step 5); the Worker reaches R2 and D1
through Wrangler bindings, not env vars.

## Dev / build

```bash
npm install
npm run dev      # next dev, local dev server
npm run build    # next build, static export to out/
npm run lint     # next lint
```

`npm start` (`next start`) does **not** work with `output: 'export'`. To preview
the built site, serve `out/` with any static file server.

Deployment is via **Cloudflare Pages**, pointed at `out/`. `.github/workflows/ci.yml`
only validates on push/PR to `main`/`master` (`npm ci`, `npx tsc --noEmit`,
`npm run lint`, `npm run build`, plus a typecheck of `worker/`). It does not deploy.

## Worker dev / deploy

```bash
cd worker
npm install
npm run dev       # wrangler dev, local worker with both D1 bindings
npm run deploy    # wrangler deploy, publishes to Cloudflare
```

Six routes (`worker/src/index.ts`): two public `GET`s (`latest-release`,
`download/:product/:file`) and four `POST` licensing routes (`initialize-tenant`,
`check-update`, `subscription-status`, `admin-reset-password-self`). Every POST
is edition-scoped: the body's `product` field (`restaurant` | `retail`) selects
the D1 binding via `selectDb`, and a missing or unknown product is a 400.

Password/PIN hashing uses PBKDF2-SHA256 with 100,000 iterations.
`admin-reset-password-self` has a per-account lockout (5 failed attempts, then a
15-minute lock, stored in `tenant_users.failed_reset_attempts` and
`reset_locked_until`).

## Database topology

Restaurant and Retail are **separate products**, each with its own D1 database,
activation keys, release line, and R2 bucket:

| Edition | D1 binding | Database | R2 binding |
|---|---|---|---|
| Restaurant | `DB_RESTAURANT` | `vipercore-releases-uae-restaurant` (`f63870ed-…`) | `R2_RESTAURANT` |
| Retail | `DB_RETAIL` | `vipercore-releases-uae-retail` (`bdc73627-…`) | `R2_RETAIL` |

Because each edition has its own database, `app_releases` needs no product
column: a database only ever holds one edition's releases.

The old single "main" database (`vipercore-releases-uae`, `5a3bde03-…`) is **no
longer bound** and can be retired once you confirm no data needs migrating out of
it. `selectDb` still falls back to a legacy `DB` binding if one exists, but
`wrangler.toml` no longer declares it.

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md#per-edition-provisioning-checklist)
for the per-edition provisioning checklist.

## Project layout

```
design.md            # the locked design system. Read before touching any page.
tokens.css           # every colour/type/space/motion token, the source of truth
tailwind.config.ts   # maps tokens into Tailwind. Defines nothing itself.

src/
  app/
    layout.tsx       # fonts (Space Grotesk / IBM Plex Sans / JetBrains Mono), metadata
    page.tsx         # the homepage section order
    globals.css      # the Hallmark stamp, base layer, component voice
    download/page.tsx    # the only page that calls the Worker
    privacy/page.tsx, terms/page.tsx
  components/
    Navbar.tsx  Footer.tsx                  # chrome (N1b nav, Ft2 footer)
    Hero.tsx  Trades.tsx  Tour.tsx          # homepage, upper
    SpecSheet.tsx  HowItWorks.tsx           # homepage, middle
    Pricing.tsx  Comparison.tsx  FAQ.tsx  CTA.tsx
    Frame.tsx        # the only image treatment: real capture + hairline
    LegalDoc.tsx     # shared shell for /privacy and /terms

public/screenshots/README.md   # shot list for the real product captures

worker/
  src/index.ts                        # the 6-route Cloudflare Worker
  migrations/0001_auth_throttle.sql   # manual one-time D1 patches
  migrations/0002_app_releases_rollout.sql
  wrangler.toml                       # 2 D1 + 2 R2 bindings, ALLOWED_ORIGIN
scripts/
  seed-d1.sql        # demo tenants/keys/releases
  seed-release.mjs   # CLI to insert one app_releases row via the D1 REST API
schema.sql           # app_releases table only
schema-full.sql      # full multi-tenant schema
```

### Unused files

These are dead but retained rather than deleted; nothing imports them:

- `src/components/Features.tsx`, `BentoGrid.tsx`: superseded by `Tour.tsx` and `SpecSheet.tsx`
- `src/components/Marquee.tsx`: superseded by `Trades.tsx`
- `src/components/Kicker.tsx`: the site now ships zero section eyebrows
- `src/components/FadeIn.tsx`: reveals are CSS-only now

`@aws-sdk/client-s3` was removed from dependencies: nothing imported it once the
Worker replaced the S3 proxy with native R2 bindings. The AWS CLI is still used
to *upload* installers, but that happens in the POS repos' release workflows, not
here. See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) step 5.

## Documentation

- [`design.md`](design.md): the locked design system. Read before changing any page.
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md): deploy runbook, D1 migrations, R2 upload.
- [`public/screenshots/README.md`](public/screenshots/README.md): shot list for the homepage captures.
