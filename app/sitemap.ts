import type { MetadataRoute } from "next";
import { projects } from "@/lib/foleide-ai";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://foleide.com";
  const staticRoutes = ["", "/ai", "/projects", "/ventures", "/experience", "/education", "/cv", "/chat", "/mcp", "/contact"];
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
