import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Lets every search engine read the whole site. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
