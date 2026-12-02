import { siteConfig } from "@/lib/constants";

/**
 * Build an absolute, self-referencing canonical URL for a Fumadocs page (`page.url`).
 *
 * Docs are canonical on the marketing apex host under `/docs/`, with trailing slashes.
 */
export function getDocsCanonicalUrl(pageUrl: string): string {
  const normalizedPath = pageUrl.startsWith("/") ? pageUrl : `/${pageUrl}`;
  const withDocsPrefix = normalizedPath.startsWith("/docs")
    ? normalizedPath
    : `/docs${normalizedPath === "/" ? "/" : normalizedPath}`;
  const withTrailingSlash = withDocsPrefix.endsWith("/") ? withDocsPrefix : `${withDocsPrefix}/`;

  return new URL(withTrailingSlash, `${siteConfig.url}/`).href;
}
