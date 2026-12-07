import { describe, expect, it } from "vitest";

import { apiRefCollection, docs } from "../../source.config";
import { apiDocsCollectionDir, mainDocsCollectionDir } from "./constants";

// The URL builders join these constants in front of every Fumadocs page path.
// They must equal the `dir` values in `source.config.ts` (which cannot import
// this module because it is bundled separately for the fumadocs-mdx pipeline),
// so a renamed folder fails here instead of silently breaking GitHub links.
describe("collection directories", () => {
  it("keeps the main docs collection dir in sync with source.config.ts", () => {
    expect(docs.dir).toBe(mainDocsCollectionDir);
  });

  it("keeps the API reference collection dir in sync with source.config.ts", () => {
    expect(apiRefCollection.dir).toBe(apiDocsCollectionDir);
  });
});
