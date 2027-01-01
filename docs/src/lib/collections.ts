import { defineDocs } from "fumadocs-mdx/macro";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const docsSchema = pageSchema.extend({
  // Opening text belongs in the markdown body; non-empty `intro` is invalid frontmatter.
  intro: z
    .string()
    .nullable()
    .optional()
    .refine((value) => value === undefined || value === null || value === "", {
      message:
        "Remove intro from frontmatter and write the opening paragraph in the markdown body.",
    }),
  slug: z.string().nullable().optional(),
  sidebar_position: z.number().nullable().optional(),
  required_permissions: z.array(z.string()).nullable().optional(),
  links: z
    .object({
      overview: z.string().nullable().optional(),
      quickstart: z.string().nullable().optional(),
      previous: z.string().nullable().optional(),
      next: z.string().nullable().optional(),
      guides: z.array(z.string()).nullable().optional(),
      related: z.array(z.string()).nullable().optional(),
      featured: z.array(z.string()).nullable().optional(),
    })
    .nullable()
    .optional(),
});

export const docs = defineDocs({
  dir: "docs",
  docs: {
    files: ["**/*.md", "**/*.mdx", "!**/README.md", "!api/**"],
    schema: docsSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const apiRefCollection = defineDocs({
  dir: "docs/api",
  docs: {
    files: ["**/*.md", "**/*.mdx"],
    schema: docsSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});
