import type { MetadataRoute } from "next";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";
import { SEO_SERVICES } from "@/data/seo-services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ahmedelgarhy.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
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
    priority: path === "" ? 1.0 : path === "/services" ? 0.95 : 0.85,
  }));

  const serviceRoutes = SEO_SERVICES.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const expertiseRoutes = DEFAULT_EXPERTISE.map((item) => ({
    url: `${baseUrl}/expertise/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...expertiseRoutes];
}
