import { loader, type InferPageType } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/lucide-icons";
import { docs } from "@/lib/collections";
import { getCanonicalDocsPageUrl, isPageExcludedFromLlmExport } from "@/lib/llm-export";

import { resolveGuideMetaDescription } from "@/lib/meta-description";
import { acronymSpacingPlugin } from "@/lib/page-tree";

export { getCanonicalDocsPageUrl, isPageExcludedFromLlmExport } from "@/lib/llm-export";

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  // baseUrl: Internal URL prefix for Fumadocs links (should be '/' when using Next.js basePath)
  // Since next.config.mjs has basePath: '/docs', this should NOT include /docs to avoid double prefix
  // Fumadocs generates /actions/, then Next.js adds /docs/ → final URL: /docs/actions/
  baseUrl: "/",
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), acronymSpacingPlugin],
});

/**
 * Build the OpenGraph image URL for a docs page.
 *
 * We keep the segments explicit so the image path matches the page slug and
 * stays stable across route changes.
 */
export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, "image.png"];

  return {
    segments,
    url: `/og/docs/${segments.join("/")}`,
  };
}

/**
 * Docs pages included in LLM export endpoints.
 */
export function getPagesForLlmExport() {
  return source.getPages().filter((page) => !isPageExcludedFromLlmExport(page.slugs));
}

/**
 * Build the LLM text version of a docs page from its title, canonical URL, and processed body.
 */
export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText("processed");
  const canonicalUrl = getCanonicalDocsPageUrl(page.url);

  return `# ${page.data.title}\n\n${canonicalUrl}\n\n${processed}`;
}

/**
 * Resolves the plain-text meta description for one Fumadocs guide page.
 *
 * Maps page frontmatter and processed body into {@link resolveGuideMetaDescription}
 * so HTML metadata and `/docs/llms.txt` share the same string. See `meta-description.ts`
 * for source priority, legal exclusions, and truncation rules.
 */
export async function getGuideMetaDescription(page: InferPageType<typeof source>) {
  const getProcessedMarkdown =
    typeof page.data.getText === "function" ? () => page.data.getText!("processed") : undefined;

  return resolveGuideMetaDescription({
    description: page.data.description,
    slugs: page.slugs,
    getProcessedMarkdown,
  });
}
