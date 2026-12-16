import { defineDocs } from "fumadocs-mdx/macro";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";
import { apiDocsCollectionDir, mainDocsCollectionDir } from "./collection-dirs";

const docsSchema = pageSchema.extend({
  intro: z.string().nullable().optional(),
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
  dir: mainDocsCollectionDir,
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
  dir: apiDocsCollectionDir,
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
