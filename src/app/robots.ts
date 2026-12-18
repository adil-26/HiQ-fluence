import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/brand-sheets", "/pitch-studio", "/api/"],
    },
    sitemap: "https://hiqfluence.example/sitemap.xml",
  };
}
