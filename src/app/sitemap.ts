import type { MetadataRoute } from "next";
import { articles } from "@/lib/content";

const base = "https://hiqfluence.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/approach", "/insights", "/brand-sheets", "/pitch-studio", "/contact", "/privacy"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    }),
  );

  const articleRoutes = articles.map((article) => ({
    url: `${base}/insights/${article.slug}`,
    lastModified: new Date(article.isoDate),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...articleRoutes];
}
