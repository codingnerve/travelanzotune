import type { MetadataRoute } from "next";
import { LEGAL_LINKS, NAV_ITEMS, SITE_URL } from "./data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...NAV_ITEMS, ...LEGAL_LINKS].map(({ href }) => ({
    url: `${SITE_URL}${href === "/" ? "" : href}`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.7,
  }));
}
