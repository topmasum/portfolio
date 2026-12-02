import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Allows search engines to index the site: /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
