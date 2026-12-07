import { describe, expect, it } from "vitest";

import {
  apiDocsCollectionDir,
  getGithubDocsEditUrl,
  getGithubDocsRawUrl,
  mainDocsCollectionDir,
} from "./constants";

describe("getGithubDocsEditUrl", () => {
  it("points the main docs root at its source file", () => {
    expect(getGithubDocsEditUrl(mainDocsCollectionDir, "index.md")).toBe(
      "https://github.com/devopness/devopness/blob/main/docs/docs/index.md",
    );
  });

  it("points a nested page at its .md source file", () => {
    expect(getGithubDocsEditUrl(mainDocsCollectionDir, "projects/edit-project.md")).toBe(
      "https://github.com/devopness/devopness/blob/main/docs/docs/projects/edit-project.md",
    );
  });

  it("points an .mdx page at its .mdx source file", () => {
    expect(getGithubDocsEditUrl(mainDocsCollectionDir, "credentials/add-aws-credential.mdx")).toBe(
      "https://github.com/devopness/devopness/blob/main/docs/docs/credentials/add-aws-credential.mdx",
    );
  });

  it("points the API reference root at its source file", () => {
    expect(getGithubDocsEditUrl(apiDocsCollectionDir, "index.md")).toBe(
      "https://github.com/devopness/devopness/blob/main/docs/docs/api/index.md",
    );
  });

  it("points a nested API file under the API collection", () => {
    expect(getGithubDocsEditUrl(apiDocsCollectionDir, "api-tokens/personal-access-tokens.md")).toBe(
      "https://github.com/devopness/devopness/blob/main/docs/docs/api/api-tokens/personal-access-tokens.md",
    );
  });
});

describe("getGithubDocsRawUrl", () => {
  it("points the main docs root at its raw source file", () => {
    expect(getGithubDocsRawUrl(mainDocsCollectionDir, "index.md")).toBe(
      "https://raw.githubusercontent.com/devopness/devopness/main/docs/docs/index.md",
    );
  });

  it("points a nested page at its raw .md source file", () => {
    expect(getGithubDocsRawUrl(mainDocsCollectionDir, "projects/edit-project.md")).toBe(
      "https://raw.githubusercontent.com/devopness/devopness/main/docs/docs/projects/edit-project.md",
    );
  });

  it("points an .mdx page at its raw .mdx source file", () => {
    expect(getGithubDocsRawUrl(mainDocsCollectionDir, "credentials/add-aws-credential.mdx")).toBe(
      "https://raw.githubusercontent.com/devopness/devopness/main/docs/docs/credentials/add-aws-credential.mdx",
    );
  });

  it("points the API reference root at its raw source file", () => {
    expect(getGithubDocsRawUrl(apiDocsCollectionDir, "index.md")).toBe(
      "https://raw.githubusercontent.com/devopness/devopness/main/docs/docs/api/index.md",
    );
  });

  it("points a nested API file under the API collection", () => {
    expect(getGithubDocsRawUrl(apiDocsCollectionDir, "api-tokens/personal-access-tokens.md")).toBe(
      "https://raw.githubusercontent.com/devopness/devopness/main/docs/docs/api/api-tokens/personal-access-tokens.md",
    );
  });
});
