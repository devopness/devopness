/**
 * Build-time meta descriptions for Devopness guide pages.
 *
 * Most guides ship without a `description` frontmatter field, so without this module,
 * search results and link previews would have no summary beyond the page title.
 *
 * Frontmatter `description` is metadata only: the docs site does not render it under
 * the page title. The opening paragraph readers see lives in the markdown body, which
 * keeps one source of truth for visible copy and avoids duplicating the same sentence
 * in the head and on the page. When `description` is omitted, plain text is derived
 * at build time from the first prose paragraph of the processed body.
 *
 * Opening text belongs in the markdown body. Non-empty `intro` in frontmatter is rejected
 * at build time; the collection schema documents that rule.
 *
 * Nothing here reads git history or calls external services. One resolved string is
 * reused for HTML meta tags, Open Graph, Twitter cards, and `/docs/llms.txt` so those
 * surfaces never disagree.
 *
 * Source priority: frontmatter `description` (returned unchanged), then the first prose
 * paragraph of processed body markdown. Authoring guidelines treat that opening sentence
 * as stating the page outcome when no custom summary is set.
 *
 * Body text uses Fumadocs "processed" markdown so `@mention` links and compiled MDX are
 * already expanded. Non-prose lines (headings, lists, tables, code fences, HTML lines,
 * and admonition bodies) are skipped when picking that paragraph because they are not
 * summaries; otherwise a warning admonition would become the search snippet.
 *
 * Pages under `legal/` skip auto-generated summaries because their openings are legal
 * boilerplate, not product summaries. An explicit frontmatter `description` on those
 * pages is still returned as-is.
 */
import { MENTION_PATTERN, normalizeDocPath } from "@/lib/internal-doc-links";

/** Search engines typically shorten snippets around this length. */
const META_DESCRIPTION_MAX_LENGTH = 155;

/**
 * Do not end a truncated description on a sentence boundary shorter than this,
 * or the snippet becomes a vague fragment.
 */
const SENTENCE_BOUNDARY_MIN_LENGTH = 50;

/** Appended when text is cut mid-thought so readers know the summary continues on the page. */
const ELLIPSIS = "...";

function isNonEmptyString(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Whether auto-generated meta descriptions should be omitted for this guide slug path. */
function shouldOmitGuideMetaDescription(slugs: string[]): boolean {
  return slugs[0] === "legal";
}

/**
 * True when a single line of processed markdown is structure (headings, lists, fences),
 * not text that could serve as a page summary.
 */
function isNonProseMarkdownLine(line: string): boolean {
  if (/^#{1,6}\s/.test(line)) return true;
  if (/^(\d+\.|[-*+])\s/.test(line)) return true;
  if (line.startsWith(">")) return true;
  if (line.startsWith("```")) return true;
  if (line.startsWith(":::")) return true;
  if (line.startsWith("|")) return true;
  if (line.startsWith("<") && line.endsWith(">")) return true;
  if (/^import\s/.test(line) || /^export\s/.test(line)) return true;
  return false;
}

/**
 * Returns the first contiguous prose paragraph from processed body markdown.
 * Skips code fences and `::: admonition` bodies so notes and warnings are not promoted
 * to the page summary.
 */
export function extractFirstProseParagraph(processedMarkdown: string): string | undefined {
  const lines = processedMarkdown.split(/\r?\n/);
  const paragraphLines: string[] = [];
  let inCodeFence = false;
  let inAdmonition = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      inCodeFence = !inCodeFence;
      if (paragraphLines.length > 0) break;
      continue;
    }
    if (inCodeFence) continue;

    if (trimmed.startsWith(":::")) {
      if (inAdmonition) {
        inAdmonition = false;
      } else {
        inAdmonition = true;
      }
      if (paragraphLines.length > 0) break;
      continue;
    }
    if (inAdmonition) continue;

    if (!trimmed) {
      if (paragraphLines.length > 0) break;
      continue;
    }
    if (isNonProseMarkdownLine(trimmed)) {
      if (paragraphLines.length > 0) break;
      continue;
    }
    paragraphLines.push(trimmed);
  }

  if (paragraphLines.length === 0) return undefined;
  return paragraphLines.join(" ");
}

/** Drops fenced code, admonition blocks, and HTML tags before inline Markdown stripping. */
function removeMarkdownBlocks(markdown: string): string {
  let text = markdown.replace(/```[\s\S]*?```/g, " ");
  text = text.replace(/:::[\s\S]*?:::/g, " ");
  text = text.replace(/<[^>]+>/g, " ");
  return text;
}

/**
 * Converts Markdown or MDX inline syntax to plain text suitable for meta tags.
 * Link labels are kept; `@mention` paths become readable titles.
 * Single underscores in `snake_case` identifiers are preserved because those names
 * appear throughout the docs as literal API and config identifiers.
 * Unicode em dashes become commas because the docs style guide avoids em dashes in prose.
 */
export function stripMarkdownToPlainText(markdown: string): string {
  let text = removeMarkdownBlocks(markdown);
  text = text.replace(/!\[[^\]]*]\([^)]*\)/g, " ");
  text = text.replace(/\[([^\]]+)]\([^)]*\)/g, "$1");

  const mentionPattern = new RegExp(MENTION_PATTERN.source, "g");
  text = text.replace(mentionPattern, (_, rawPath: string) => {
    const docPath = normalizeDocPath(rawPath);
    const segments = docPath.split("/").filter(Boolean);
    const slug = segments.at(-1) ?? "home";
    return slug.replaceAll("-", " ").replace(/^\w/, (char) => char.toUpperCase());
  });

  text = text.replace(/\*\*([^*]+)\*\*/g, "$1");
  text = text.replace(/__([^_]+)__/g, "$1");
  text = text.replace(/\*([^*]+)\*/g, "$1");
  text = text.replace(/(?<![A-Za-z0-9])_([^_\n]+?)_(?![A-Za-z0-9])/g, "$1");
  text = text.replace(/`([^`]+)`/g, "$1");

  text = text.replace(/\s*\u2014\s*/g, ", ").replace(/\s*\u2013\s*/g, "-");
  return text.replace(/\s+/g, " ").trim();
}

/**
 * Finds the last sentence-ending punctuation at or before `maxLength` that is followed
 * by whitespace or end of string, so abbreviations with a period mid-token are ignored.
 */
function findSentenceEndIndex(text: string, maxLength: number): number {
  const limit = Math.min(maxLength, text.length);
  for (let index = limit - 1; index >= SENTENCE_BOUNDARY_MIN_LENGTH; index -= 1) {
    const char = text[index];
    if (!".!?".includes(char ?? "")) continue;
    const next = text[index + 1];
    if (next === undefined || /\s/.test(next)) {
      return index + 1;
    }
  }
  return -1;
}

/**
 * Shortens plain text to about {@link META_DESCRIPTION_MAX_LENGTH} characters.
 * Prefers a complete sentence when one ends past {@link SENTENCE_BOUNDARY_MIN_LENGTH};
 * otherwise cuts on the last word boundary, trims trailing punctuation, and appends
 * {@link ELLIPSIS} to show the sentence was truncated.
 */
export function truncateMetaDescription(
  plainText: string,
  maxLength = META_DESCRIPTION_MAX_LENGTH,
): string {
  if (plainText.length <= maxLength) return plainText;

  const sentenceEnd = findSentenceEndIndex(plainText, maxLength);
  if (sentenceEnd >= SENTENCE_BOUNDARY_MIN_LENGTH) {
    return plainText.slice(0, sentenceEnd).trim();
  }

  const wordLimit = maxLength - ELLIPSIS.length;
  let slice = plainText.slice(0, wordLimit);
  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace > 0) {
    slice = slice.slice(0, lastSpace);
  }
  slice = slice.replace(/[,;:\-–—]+$/, "").trim();
  return slice ? `${slice}${ELLIPSIS}` : `${plainText.slice(0, wordLimit).trim()}${ELLIPSIS}`;
}

/**
 * Strips Markdown from body-derived text and applies length limits.
 * Returns `undefined` when nothing remains after stripping.
 */
export function formatGeneratedMetaDescription(markdownOrPlain: string): string | undefined {
  const plain = stripMarkdownToPlainText(markdownOrPlain);
  if (!plain) return undefined;
  return truncateMetaDescription(plain);
}

export interface GuideMetaDescriptionInput {
  description?: string | null;
  slugs?: string[];
  getProcessedMarkdown?: () => Promise<string>;
}

/**
 * Resolves the plain-text meta description for one guide at build time.
 *
 * Order: frontmatter `description` (trimmed only), then the first prose paragraph from
 * processed body markdown when available. Legal slugs skip generation unless
 * `description` frontmatter was set. Returns `undefined` when no usable text exists.
 */
export async function resolveGuideMetaDescription(
  input: GuideMetaDescriptionInput,
): Promise<string | undefined> {
  if (isNonEmptyString(input.description)) {
    return input.description.trim();
  }

  if (input.slugs && shouldOmitGuideMetaDescription(input.slugs)) {
    return undefined;
  }

  if (input.getProcessedMarkdown) {
    const processed = await input.getProcessedMarkdown();
    const paragraph = extractFirstProseParagraph(processed);
    if (paragraph) {
      const description = formatGeneratedMetaDescription(paragraph);
      if (description) return description;
    }
  }

  return undefined;
}
