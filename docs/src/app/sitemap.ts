/**
 * Static sitemap for the docs export (`output: "export"`).
 * URLs are absolute using `siteConfig.docsUrl` so a marketing sitemap index can reference
 * `https://<DEVOPNESS_URL_SITE>/docs/sitemap.xml`.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */
import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants";
import { getApiReferenceSource } from "@/lib/openapi";
import { getPageLastModified } from "@/lib/sitemap-lastmod";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const apiSource = await getApiReferenceSource();

  return [...source.getPages(), ...apiSource.getPages()].map((page) => {
    const path = page.url.endsWith("/") ? page.url : `${page.url}/`;
    const lastModified = getPageLastModified(page.absolutePath);
    return {
      // `siteConfig.docsUrl` already includes `/docs`; avoid `new URL('/…', base)` which drops that prefix.
      url: `${siteConfig.docsUrl}${path}`,
      changeFrequency: "weekly" as const,
      ...(lastModified ? { lastModified } : {}),
    };
  });
}
