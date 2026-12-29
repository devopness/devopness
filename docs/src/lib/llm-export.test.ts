import { beforeEach, describe, expect, it, vi } from "vitest";

describe("isPageExcludedFromLlmExport", () => {
  let isPageExcludedFromLlmExport: typeof import("./llm-export").isPageExcludedFromLlmExport;

  beforeEach(async () => {
    vi.resetModules();
    ({ isPageExcludedFromLlmExport } = await import("./llm-export"));
  });

  it("excludes legal pages", () => {
    expect(isPageExcludedFromLlmExport(["legal"])).toBe(true);
    expect(isPageExcludedFromLlmExport(["legal", "privacy-policy"])).toBe(true);
  });

  it("excludes authoring guidelines", () => {
    expect(isPageExcludedFromLlmExport(["authoring-guidelines"])).toBe(true);
  });

  it("includes product documentation pages", () => {
    expect(isPageExcludedFromLlmExport(["actions"])).toBe(false);
    expect(isPageExcludedFromLlmExport(["projects", "add-project"])).toBe(false);
  });
});

describe("getCanonicalDocsPageUrl", () => {
  let getCanonicalDocsPageUrl: typeof import("./llm-export").getCanonicalDocsPageUrl;

  beforeEach(async () => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_DEVOPNESS_URL_SITE", "https://devopness.com");
    ({ getCanonicalDocsPageUrl } = await import("./llm-export"));
  });

  it("appends paths under docsUrl with a trailing slash", () => {
    expect(getCanonicalDocsPageUrl("/actions/")).toBe("https://devopness.com/docs/actions/");
    expect(getCanonicalDocsPageUrl("/actions")).toBe("https://devopness.com/docs/actions/");
    expect(getCanonicalDocsPageUrl("/")).toBe("https://devopness.com/docs/");
  });
});
