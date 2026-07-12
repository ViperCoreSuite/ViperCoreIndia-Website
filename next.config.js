/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — all dynamic logic (licensing, release metadata, installer
  // downloads) lives in the Cloudflare Worker. Exported to `out/` and deployed to
  // Cloudflare Pages (free tier, commercial use permitted).
  output: 'export',
  images: { unoptimized: true },
};

module.exports = nextConfig;
