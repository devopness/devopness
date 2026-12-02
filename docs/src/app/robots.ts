import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/docs/",
    },
    sitemap: `${siteConfig.url}/docs/sitemap.xml`,
  };
}
