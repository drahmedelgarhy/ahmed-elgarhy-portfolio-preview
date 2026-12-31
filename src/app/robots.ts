import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/admin", "/admin/*", "/portal", "/portal/*", "/auth/*", "/api/*"];

  return {
    rules: [
      { userAgent: "Googlebot", allow: "/", disallow: disallowed },
      { userAgent: "Bingbot", allow: "/", disallow: disallowed },
      { userAgent: "GPTBot", allow: "/", disallow: disallowed },
      { userAgent: "ChatGPT-User", allow: "/", disallow: disallowed },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: disallowed },
      { userAgent: "PerplexityBot", allow: "/", disallow: disallowed },
      { userAgent: "ClaudeBot", allow: "/", disallow: disallowed },
      { userAgent: "Claude-SearchBot", allow: "/", disallow: disallowed },
      { userAgent: "Google-Extended", allow: "/", disallow: disallowed },
      { userAgent: "Applebot", allow: "/", disallow: disallowed },
      { userAgent: "*", allow: "/", disallow: disallowed },
    ],
    sitemap: "https://ahmedelgarhy.com/sitemap.xml",
    host: "https://ahmedelgarhy.com",
  };
}
