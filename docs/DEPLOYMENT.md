# Deployment runbook

This repo holds the **ViperCore India** marketing website only: a fully
static Next.js export with no server and no API routes. The Cloudflare
Worker that powers tenant activation, subscription checks, and installer
downloads (for both the UAE and India editions) lives in a separate repo,
`ViperCoreSuite/ViperCoreUAE-Website` (`worker/`), and is deployed from
there. This repo does not contain `worker/`, D1 schema files, or D1/R2 ops
scripts — see "Worker, D1 and R2 ops" below.

`.github/workflows/ci.yml` validates (typecheck, lint, build) on push/PR to
`main`/`master`. `.github/workflows/deploy.yml` builds and deploys `out/` to
Cloudflare Pages on every push to `master`, using the
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets.

## Website (Next.js, static export)

```bash
npm install
npm run build     # next build, next.config.js sets output: 'export' -> emits out/
```

The build produces a **fully static site in `out/`**. There is no Node
server and no API route in this repo; everything dynamic lives in the
Worker (in the UAE repo).

Deploy `out/` to **Cloudflare Pages**, project name `vipercore-india-site`:

- Build command: `npm run build`
- Output directory: `out`
- Node version: 22 (matches CI)

`npm start` (`next start`) does **not** work with `output: 'export'`. To
preview the build locally, serve `out/` with any static file server.

Only two environment variables affect the site, and both are baked in at
build time (they are `NEXT_PUBLIC_*`, so they must be set on the Pages
project, not at runtime):

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://vipercore-india-site.pages.dev` (custom domain pending, see flags) | `metadataBase` for OG/canonical URLs |
| `NEXT_PUBLIC_WORKER_URL` | the production worker URL | Worker origin the `/download` page calls |

No D1 or R2 credentials are needed to build or serve the site. If you are
changing either default, set it on the Pages project and rebuild; changing
it after the fact has no effect on an already-built `out/`.

**If you add a new origin** (a preview deployment, a staging domain), it
needs to be added to the Worker's `ALLOWED_ORIGIN` allowlist — that change
happens in the UAE repo (see below), not here.

## Worker, D1 and R2 ops (all in the UAE repo)

The Cloudflare Worker (`worker/src/index.ts`), its D1 databases, its R2
buckets, and every migration/seed/ops script for them live in
**`ViperCoreSuite/ViperCoreUAE-Website`**, not in this repo. That includes:

- `wrangler deploy` / `wrangler dev` for the Worker
- D1 schema bootstrap and migrations (`schema-full.sql`, `schema.sql`,
  `worker/migrations/*.sql`)
- Seeding activation/download keys and demo data
  (`scripts/seed-d1.sql`, `scripts/seed-release.mjs`,
  `scripts/gen-download-keys.mjs`)
- R2 release uploads from the POS repos

The Worker already serves **both** the UAE and India editions (separate D1
databases and R2 buckets per edition/region). This site's `/download` page
just calls the Worker's public routes over HTTPS
(`NEXT_PUBLIC_WORKER_URL`); it never touches D1 or R2 directly. For the
full Worker/D1/R2 runbook — routes, database topology, migrations, seeding,
R2 upload flow — see `docs/DEPLOYMENT.md` in the UAE repo.
