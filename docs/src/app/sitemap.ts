import type { MetadataRoute } from "next";

import { getDocsCanonicalUrl } from "@/lib/docs-canonical";
import { getApiReferenceSource } from "@/lib/openapi";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const apiSource = await getApiReferenceSource();

  return [...source.getPages(), ...apiSource.getPages()].map((page) => ({
    url: getDocsCanonicalUrl(page.url),
    changeFrequency: "weekly",
  }));
}
