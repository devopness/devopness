import { describe, expect, it } from "vitest";

import {
  extractFirstProseParagraph,
  formatGeneratedMetaDescription,
  stripMarkdownToPlainText,
  truncateMetaDescription,
} from "./meta-description";

describe("extractFirstProseParagraph", () => {
  it("skips headings and returns the first prose block", () => {
    const markdown = `## About

First paragraph with more detail.

Second paragraph.`;
    expect(extractFirstProseParagraph(markdown)).toBe("First paragraph with more detail.");
  });

  it("skips list items before prose", () => {
    const markdown = `- First bullet
- Second bullet

Real opening paragraph here.`;
    expect(extractFirstProseParagraph(markdown)).toBe("Real opening paragraph here.");
  });

  it("skips import lines before prose", () => {
    const markdown = `import { Foo } from "bar";

Actual guide summary paragraph.`;
    expect(extractFirstProseParagraph(markdown)).toBe("Actual guide summary paragraph.");
  });

  it("skips admonition blocks before prose", () => {
    const markdown = `:::note
Do not use this block as the summary.
:::

Useful first paragraph for search results.`;
    expect(extractFirstProseParagraph(markdown)).toBe("Useful first paragraph for search results.");
  });
});

describe("stripMarkdownToPlainText", () => {
  it("keeps snake_case identifiers", () => {
    expect(stripMarkdownToPlainText("Set `my_env_var` or my_env_var in the pipeline.")).toBe(
      "Set my_env_var or my_env_var in the pipeline.",
    );
  });
});

describe("truncateMetaDescription", () => {
  it("prefers a sentence boundary inside the limit", () => {
    const text =
      "This opening sentence is long enough to qualify for sentence-boundary truncation. " +
      "Another sentence follows with extra words that should not appear in the shortened meta description output.";
    const truncated = truncateMetaDescription(text, 120);
    expect(truncated.endsWith(".")).toBe(true);
    expect(truncated.length).toBeLessThanOrEqual(120);
  });

  it("truncates on a word boundary with ellipsis", () => {
    const text =
      "Long intro without a period under the limit " +
      "Devopness allows you to provision a server on AWS using Elastic Compute Cloud (EC2) and manage it through Devopness to";
    const truncated = truncateMetaDescription(text, 120);
    expect(truncated.length).toBeLessThanOrEqual(120);
    expect(truncated.endsWith("...")).toBe(true);
    expect(truncated.endsWith(",...")).toBe(false);
  });
});

describe("formatGeneratedMetaDescription", () => {
  it("combines stripping and truncation", () => {
    const long =
      "Devopness creates an action every time you run a pipeline. " +
      "Extra padding text that should be removed because meta descriptions must stay short for search results and social cards.";
    const result = formatGeneratedMetaDescription(long);
    expect(result).toBeDefined();
    expect(result!.length).toBeLessThanOrEqual(155);
  });
});
