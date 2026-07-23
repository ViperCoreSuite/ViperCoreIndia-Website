# ViperCore India Website

Marketing site for the ViperCore POS SaaS, India edition. Serves the public
marketing pages as a **fully static export**. There is no server, no API
route, and no Cloudflare Worker in this repo.

All dynamic behaviour (tenant activation, subscription status, admin
password recovery, update checks, and installer downloads) is handled by a
**shared Cloudflare Worker that lives in a separate repo**,
`ViperCoreSuite/ViperCoreUAE-Website` (`worker/`). That Worker already
serves both the UAE and India editions of ViperCore Restaurant and ViperCore
Retail, each with its own D1 database and R2 bucket. This site's
`/download` page is the only page that talks to it, over HTTPS via
`NEXT_PUBLIC_WORKER_URL`.

## Stack

- **Website**: Next.js 15 (App Router, `src/app/`), React 19, TypeScript, Tailwind CSS v3.
  `next.config.js` sets `output: 'export'`, so `npm run build` emits a static site
  to `out/`. There are **no API routes and no Node server** in this repo.
- **Design system**: see [`design.md`](design.md) and [`tokens.css`](tokens.css).
  Read `design.md` before changing any page. It is the source of truth for
  colour, type, spacing, motion, and component voice.

## Architecture

```
Browser ──► Cloudflare Pages (static `out/`)      the marketing pages
   │
   └──────► Cloudflare Worker (in the UAE repo)   everything dynamic
                 GET  /latest-release?product=…    release metadata
                 GET  /download/:product/:file     installer, streamed from R2
                 POST /initialize-tenant
                 POST /check-update
                 POST /subscription-status
                 POST /admin-reset-password-self
                 POST /verify-download-key
```

The site is static, so the browser calls the Worker directly. `/download` is
the only page that talks to it, via `NEXT_PUBLIC_WORKER_URL`.

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values. **Do not commit
`.env.local`**; it is gitignored. If `.env.local` is absent, the code falls
back to sensible defaults and the build still succeeds.

| Variable | Used by | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `src/app/layout.tsx` | Public site origin, used as `metadataBase` for OG/canonical URLs. Defaults to `https://vipercore-india-site.pages.dev` (custom domain pending). |
| `NEXT_PUBLIC_WORKER_URL` | `src/app/download/DownloadFlow.tsx` | Worker origin the download page calls. Defaults to the production worker URL. |

## Dev / build

```bash
npm install
npm run dev      # next dev, local dev server
npm run build    # next build, static export to out/
npm run lint     # next lint
```

`npm start` (`next start`) does **not** work with `output: 'export'`. To
preview the built site, serve `out/` with any static file server.

`.github/workflows/ci.yml` validates on push/PR to `main`/`master` (`npm ci`,
`npx tsc --noEmit`, `npm run lint`, `npm run build`).
`.github/workflows/deploy.yml` builds and deploys `out/` to Cloudflare Pages
(project `vipercore-india-site`) on every push to `master`.

## Editions

Two editions, matching the shared Worker's product identifiers:
**ViperCore India Restaurant** and **ViperCore India Retail**. Each requires
a separate one-time licence purchase; see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
for how the Worker (in the UAE repo) keys releases and downloads per edition.

## Project layout

```
design.md            # the locked design system. Read before touching any page.
tokens.css           # every colour/type/space/motion token, the source of truth
tailwind.config.ts   # maps tokens into Tailwind. Defines nothing itself.

src/
  app/
    layout.tsx       # fonts, metadata
    page.tsx         # the homepage section order
    globals.css      # the Hallmark stamp, base layer, component voice
    download/page.tsx, DownloadFlow.tsx    # the only page that calls the Worker
    privacy/page.tsx, terms/page.tsx
  components/
    Navbar.tsx  Footer.tsx                  # chrome (N1b nav, Ft2 footer)
    Hero.tsx  Trades.tsx  Tour.tsx          # homepage, upper
    SpecSheet.tsx  HowItWorks.tsx           # homepage, middle
    Pricing.tsx  Comparison.tsx  FAQ.tsx  CTA.tsx
    Frame.tsx        # the only image treatment: real capture + hairline
    LegalDoc.tsx     # shared shell for /privacy and /terms

public/screenshots/README.md   # shot list for the real product captures
```

### Unused files

These are dead but retained rather than deleted; nothing imports them:

- `src/components/Features.tsx`, `BentoGrid.tsx`: superseded by `Tour.tsx` and `SpecSheet.tsx`
- `src/components/Marquee.tsx`: superseded by `Trades.tsx`
- `src/components/Kicker.tsx`: the site now ships zero section eyebrows
- `src/components/FadeIn.tsx`: reveals are CSS-only now

## Worker, D1, R2 and SQL/ops scripts

None of that lives in this repo. The Worker source, `wrangler.toml`,
D1 migrations, D1 schema files (`schema.sql`, `schema-full.sql`), and
ops scripts (`scripts/seed-d1.sql`, `scripts/seed-release.mjs`,
`scripts/gen-download-keys.mjs`) all live in and are deployed from
`ViperCoreSuite/ViperCoreUAE-Website`. See that repo's
`docs/DEPLOYMENT.md` for the full runbook (routes, database topology,
migrations, seeding, R2 upload flow). This repo only needs `npm install`
and `npm run build`.

## Documentation

- [`design.md`](design.md): the locked design system. Read before changing any page.
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md): this site's deploy runbook, and where to find the Worker/D1/R2 runbook.
- [`public/screenshots/README.md`](public/screenshots/README.md): shot list for the homepage captures.
