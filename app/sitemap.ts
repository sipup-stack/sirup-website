import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { legalNav, nav, site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", ...nav.map((n) => n.href), ...legalNav.map((n) => n.href)].map((p) => ({ url: site.url + p }));
}
