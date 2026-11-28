import type { MetadataRoute } from "next";

import { SITE } from "@/features/constants";
import { baseURL } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "Yashaswee",
    description: SITE.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#667eea",
    icons: [
      {
        src: `${baseURL}/favicon.ico`,
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
