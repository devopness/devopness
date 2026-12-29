import type { Item } from "fumadocs-core/page-tree";
import { isValidElement } from "react";
import { describe, expect, test } from "vitest";

import { createApiSidebarMethodBadgesPlugin } from "@/lib/page-tree";

function transformFile(
  plugin: ReturnType<typeof createApiSidebarMethodBadgesPlugin>,
  node: Item,
): Item {
  const file = plugin.transformPageTree?.file;
  if (!file) throw new Error("Expected a file transformer");

  return file.call({} as never, node);
}

describe("createApiSidebarMethodBadgesPlugin", () => {
  const plugin = createApiSidebarMethodBadgesPlugin(
    new Map([
      ["(generated-openapi)/servers/getServer", "get"],
      ["(generated-openapi)/applications/deleteApplication", "DELETE"],
    ]),
  );

  test("prefixes generated API entries with a colored HTTP verb badge", () => {
    const result = transformFile(plugin, {
      type: "page",
      name: "Get a server by ID",
      url: "/docs/api/servers/getServer",
      $ref: "/(generated-openapi)/servers/getServer.mdx",
    });

    expect(isValidElement(result.name)).toBe(true);
    if (!isValidElement<{ className?: string; children?: unknown[] }>(result.name)) return;

    expect(result.name.props.className).toBe("devopness-sidebar-page");
    const [badge, title] = result.name.props.children ?? [];
    expect(isValidElement<{ className?: string; children?: string }>(badge)).toBe(true);
    expect(isValidElement<{ children?: string }>(title)).toBe(true);
    if (!isValidElement<{ className?: string; children?: string }>(badge)) return;
    if (!isValidElement<{ children?: string }>(title)) return;

    expect(badge.props.className).toBe("devopness-http-method devopness-method-get");
    expect(badge.props.children).toBe("GET");
    expect(title.props.children).toBe("Get a server by ID");
  });

  test("normalizes acronyms for entries without a known method", () => {
    const result = transformFile(plugin, {
      type: "page",
      name: "S S H keys",
      url: "/docs/api/ssh-keys",
      $ref: "/(generated-openapi)/ssh-keys/index.mdx",
    });

    expect(result.name).toBe("SSH keys");
  });
});
