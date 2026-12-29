import type { MetadataRoute } from "next";
import { navLinks } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

/** Tells search engines which pages exist. */
export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map(({ href }) => ({
    url: new URL(href, siteUrl).toString(),
  }));
}
