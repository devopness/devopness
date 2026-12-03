/**
 * Static robots.txt for the docs export; points crawlers at the docs sitemap.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */
import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/docs/",
    },
    sitemap: `${siteConfig.docsUrl}/sitemap.xml`,
  };
}
