/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — all dynamic logic (licensing, release metadata, installer
  // downloads) lives in the Cloudflare Worker. Exported to `out/` and deployed to
  // Cloudflare Pages (free tier, commercial use permitted).
  output: 'export',
  images: { unoptimized: true },
  // Pin the tracing root to this repo: a stray lockfile in the user profile
  // directory otherwise makes Next.js infer the wrong workspace root.
  outputFileTracingRoot: __dirname,
};

module.exports = nextConfig;
