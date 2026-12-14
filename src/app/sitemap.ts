import type { MetadataRoute } from "next";

// Static sitemap for the public routes. Emitted to out/sitemap.xml at
// build time (compatible with output: 'export'). Base URL comes from the same
// env var metadataBase uses, so a domain cutover only changes one place.
const BASE =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vipercore-india-site.pages.dev";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // /download is left out on purpose: it is noindex (a gated flow), and a
  // sitemap that lists a noindex page is reported as an error by Google.
  const routes = ["", "/petpooja-alternative", "/buy", "/privacy", "/terms"];
  return routes.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/petpooja-alternative" ? 0.8 : 0.6,
  }));
}
