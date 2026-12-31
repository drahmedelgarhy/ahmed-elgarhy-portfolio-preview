import type { MetadataRoute } from "next";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";
import { SEO_SERVICES } from "@/data/seo-services";
import { FLAGSHIP_PROJECTS } from "@/data/flagship-projects";
import { COURSES_CATALOG } from "@/data/courses";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ahmedelgarhy.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/courses",
    "/services",
    "/stores",
    "/stores/demo/perfumes",
    "/stores/demo/fashion",
    "/stores/demo/electronics",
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
    "/llms.txt",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority:
      path === ""
        ? 1.0
        : path === "/courses"
          ? 0.98
          : path === "/services" || path === "/stores"
            ? 0.95
            : 0.85,
  }));

  const serviceRoutes = SEO_SERVICES.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const portfolioRoutes = FLAGSHIP_PROJECTS.map((proj) => ({
    url: `${baseUrl}/portfolio/${proj.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const expertiseRoutes = DEFAULT_EXPERTISE.map((item) => ({
    url: `${baseUrl}/expertise/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const courseRoutes = COURSES_CATALOG.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  return [...staticRoutes, ...serviceRoutes, ...courseRoutes, ...portfolioRoutes, ...expertiseRoutes];
}
