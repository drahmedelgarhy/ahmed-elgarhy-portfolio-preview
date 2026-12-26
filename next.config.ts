import path from "node:path";
import type { NextConfig } from "next";

const isCapacitorExport = process.env.NEXT_BUILD_TARGET === "capacitor";
const isGhPagesExport = process.env.NEXT_BUILD_TARGET === "gh-pages";
const isStaticExport = isCapacitorExport || isGhPagesExport;
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  ...(isGhPagesExport ? { trailingSlash: true } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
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
