import { siteConfig } from "@/lib/constants";

/**
 * Build an absolute docs URL for a page path, matching sitemap canonical rules.
 *
 * `pageUrl` is Fumadocs' internal path (for example `/actions/`). `siteConfig.docsUrl`
 * already includes `/docs`, so paths are appended without an extra prefix.
 */
export function getCanonicalDocsPageUrl(pageUrl: string) {
  const path = pageUrl.endsWith("/") ? pageUrl : `${pageUrl}/`;
  return `${siteConfig.docsUrl}${path}`;
}

/**
 * Whether a page should be omitted from `llms.txt` and `llms-full.txt`.
 */
export function isPageExcludedFromLlmExport(slugs: string[]) {
  if (slugs[0] === "legal") return true;
  return slugs.length === 1 && slugs[0] === "authoring-guidelines";
}
