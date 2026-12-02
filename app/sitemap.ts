import type { MetadataRoute } from "next";
import { projects } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

// Tells Google which pages exist: /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${siteUrl}/work/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
