import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { remarkDirectiveAdmonition } from "fumadocs-core/mdx-plugins";
import { defineConfig } from "fumadocs-mdx/config";
import remarkDirective from "remark-directive";

import { remarkMentionLink } from "./src/plugins/remark-mention-link";

const configDir = dirname(fileURLToPath(import.meta.url));
const docsContentDir = existsSync(join(configDir, "docs", "api", "index.md"))
  ? join(configDir, "docs")
  : join(configDir, "..", "docs");

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [
      [remarkDirective],
      [remarkDirectiveAdmonition],
      [remarkMentionLink, { docsRoot: docsContentDir }],
    ],
  },
  plugins: [
    {
      name: "intro-to-description",
      doc: {
        frontmatter: (data: Record<string, unknown>) => {
          if (data.intro && !data.description) {
            data.description = data.intro;
          }
          return data;
        },
      },
    },
  ],
});
