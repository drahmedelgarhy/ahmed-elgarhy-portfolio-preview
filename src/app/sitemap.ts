import type { MetadataRoute } from "next";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ahmedelgarhy.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/experience",
    "/expertise",
    "/portfolio",
    "/skills",
    "/certifications",
    "/training",
    "/articles",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.85,
  }));

  const expertiseRoutes = DEFAULT_EXPERTISE.map((item) => ({
    url: `${baseUrl}/expertise/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...expertiseRoutes];
}
