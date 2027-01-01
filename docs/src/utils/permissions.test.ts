import { describe, expect, it } from "vitest";

import { formatPermissionHumanReadable, getPermissionHint } from "./permissions";

describe("formatPermissionHumanReadable", () => {
  it("formats a known permission using the static permissions data", () => {
    expect(formatPermissionHumanReadable("application:create")).toEqual({
      resource_type: "Application",
      permission: "Add",
    });
  });

  it("trims whitespace before formatting", () => {
    expect(formatPermissionHumanReadable("  application:update  ")).toEqual({
      resource_type: "Application",
      permission: "Edit",
    });
  });

  it("falls back to title-cased segments for a valid but unknown permission", () => {
    expect(formatPermissionHumanReadable("foo:bar")).toEqual({
      resource_type: "Foo",
      permission: "Bar",
    });
  });

  it("returns a best-effort fallback when the permission type is missing", () => {
    expect(formatPermissionHumanReadable("application")).toEqual({
      resource_type: "Application",
      permission: "",
    });
  });

  it("returns a best-effort fallback when the permission type is empty", () => {
    expect(formatPermissionHumanReadable("application:")).toEqual({
      resource_type: "Application",
      permission: "",
    });
  });

  it("returns a best-effort fallback when the resource type is missing", () => {
    expect(formatPermissionHumanReadable(":read")).toEqual({
      resource_type: "",
      permission: "Read",
    });
  });

  it("returns a best-effort fallback for a resource type with consecutive hyphens", () => {
    expect(formatPermissionHumanReadable("server--x:read")).toEqual({
      resource_type: "Server X",
      permission: "Read",
    });
  });
});

describe("getPermissionHint", () => {
  it("returns the catalog hint for a known permission", () => {
    expect(getPermissionHint("application:delete")).toBe("Allow to delete/remove applications");
  });

  it("returns undefined for dynamic placeholders and unknown permissions", () => {
    expect(getPermissionHint("{resource_type}:update")).toBeUndefined();
    expect(getPermissionHint("unknown:read")).toBeUndefined();
  });
});
