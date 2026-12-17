import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/portfolio";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `${siteUrl}/${locale}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    });

    for (const project of PROJECTS) {
      entries.push({
        url: `${siteUrl}/${locale}/work/${project.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: project.tier === "flagship" ? 0.9 : 0.7,
      });
    }
  }

  return entries;
}
