import path from "node:path";
import type { NextConfig } from "next";

const isCapacitorExport = process.env.NEXT_BUILD_TARGET === "capacitor";
const isGhPagesExport = process.env.NEXT_BUILD_TARGET === "gh-pages";
const isStaticExport = isCapacitorExport || isGhPagesExport;
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isStaticExport ? { output: "export" } : {}),
  ...(isGhPagesExport ? { trailingSlash: true } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-DNS-Prefetch-Control", value: "on" },
                {
                  key: "Permissions-Policy",
                  value: "camera=(self), microphone=(), geolocation=(), interest-cohort=()",
                },
              ],
            },
          ];
        },
      }
    : {}),
  turbopack: {
    root: path.resolve(process.cwd()),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: isStaticExport,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "ahmed-b7e70.firebasestorage.app",
      },
      {
        protocol: "https",
        hostname: "ahmedelgarhy-dc160.firebasestorage.app",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
