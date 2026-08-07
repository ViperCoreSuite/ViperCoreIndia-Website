import type { MetadataRoute } from "next";

// Emitted to out/robots.txt at build time (compatible with output: 'export').
const BASE =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vipercore-india-site.pages.dev";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
