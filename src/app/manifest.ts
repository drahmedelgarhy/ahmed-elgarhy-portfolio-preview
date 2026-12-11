import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/base-path";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ahmed Elgarhy | أحمد الجارحي",
    short_name: "AE Ecosystem",
    description:
      "Premium Personal Digital Ecosystem, Client Portal & Executive Control Center for Ahmed Elgarhy.",
    start_url: withBasePath("/"),
    display: "standalone",
    background_color: "#F7F8FA",
    theme_color: "#071F49",
    orientation: "portrait-primary",
    icons: [
      {
        src: withBasePath("/icons/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: withBasePath("/icons/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: withBasePath("/icons/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
