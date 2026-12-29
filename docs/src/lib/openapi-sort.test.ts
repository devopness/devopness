import { describe, expect, test } from "vitest";

import { sortGeneratedOpenApiFiles } from "@/lib/openapi-sort";

const files = [
  {
    type: "meta" as const,
    path: "(generated-openapi)/meta.json",
    data: { pages: ["servers", "applications", "actions"] },
  },
  {
    type: "meta" as const,
    path: "(generated-openapi)/servers/meta.json",
    data: { title: "Servers", pages: ["deleteServer", "getServer"] },
  },
  {
    type: "meta" as const,
    path: "(generated-openapi)/applications/meta.json",
    data: { title: "Applications", pages: ["updateApplication", "deleteApplication"] },
  },
  {
    type: "meta" as const,
    path: "(generated-openapi)/actions/meta.json",
    data: { title: "Actions", pages: ["retryAction", "getAction"] },
  },
  {
    type: "page" as const,
    path: "(generated-openapi)/servers/deleteServer.mdx",
    data: { title: "Delete a given server" },
  },
  {
    type: "page" as const,
    path: "(generated-openapi)/servers/getServer.mdx",
    data: { title: "Get a server by ID" },
  },
  {
    type: "page" as const,
    path: "(generated-openapi)/applications/updateApplication.mdx",
    data: { title: "Update an existing application" },
  },
  {
    type: "page" as const,
    path: "(generated-openapi)/applications/deleteApplication.mdx",
    data: { title: "Delete a given application" },
  },
  {
    type: "page" as const,
    path: "(generated-openapi)/actions/retryAction.mdx",
    data: { title: "Retry an action" },
  },
  {
    type: "page" as const,
    path: "(generated-openapi)/actions/getAction.mdx",
    data: { title: "Get an action by ID" },
  },
  {
    type: "meta" as const,
    path: "meta.json",
    data: { pages: ["index", "...(generated-openapi)"] },
  },
];

describe("sortGeneratedOpenApiFiles", () => {
  test("sorts tag folders and operation pages alphabetically by visible title", () => {
    const result = sortGeneratedOpenApiFiles(files);
    const meta = (path: string) =>
      result.find((file) => file.path === path)?.data as {
        pages: string[];
      };

    expect(meta("(generated-openapi)/meta.json").pages).toEqual([
      "actions",
      "applications",
      "servers",
    ]);
    expect(meta("(generated-openapi)/applications/meta.json").pages).toEqual([
      "deleteApplication",
      "updateApplication",
    ]);
    expect(meta("(generated-openapi)/servers/meta.json").pages).toEqual([
      "deleteServer",
      "getServer",
    ]);
    expect(meta("(generated-openapi)/actions/meta.json").pages).toEqual([
      "getAction",
      "retryAction",
    ]);
  });

  test("keeps manual meta files untouched", () => {
    const result = sortGeneratedOpenApiFiles(files);
    const manualMeta = result.find((file) => file.path === "meta.json")?.data as {
      pages: string[];
    };

    expect(manualMeta.pages).toEqual(["index", "...(generated-openapi)"]);
  });
});
