import { describe, expect, test } from "vitest";

import { getOperationPermissionEntries, hasOperationAuthHeader } from "@/lib/openapi-metadata";

const document = {
  paths: {
    "/applications/{application_id}": {
      delete: {
        "x-devopness-permissions": ["application:delete", "application:read", "application:update"],
      },
    },
    "/variables/{resource_type}/{resource_id}": {
      post: {
        "x-devopness-permissions": ["{resource_type}:update"],
      },
    },
    "/projects/{project_id}": {
      get: {
        "x-devopness-permissions": [],
      },
    },
  },
};

describe("getOperationPermissionEntries", () => {
  test("reads flat permissions from an operation object", () => {
    expect(
      getOperationPermissionEntries(
        (document.paths as any)["/applications/{application_id}"].delete,
        "/applications/{application_id}",
        "DELETE",
      ),
    ).toEqual([
      {
        path: "/applications/{application_id}",
        method: "DELETE",
        permission: "application:delete",
      },
      {
        path: "/applications/{application_id}",
        method: "DELETE",
        permission: "application:read",
      },
      {
        path: "/applications/{application_id}",
        method: "DELETE",
        permission: "application:update",
      },
    ]);

    expect(getOperationPermissionEntries({}, "/projects/{project_id}", "GET")).toBeNull();
    expect(
      getOperationPermissionEntries(
        (document.paths as any)["/projects/{project_id}"].get,
        "/projects/{project_id}",
        "GET",
      ),
    ).toEqual([]);
  });

  test("keeps dynamic permission placeholders", () => {
    expect(
      getOperationPermissionEntries(
        (document.paths as any)["/variables/{resource_type}/{resource_id}"].post,
        "/variables/{resource_type}/{resource_id}",
        "POST",
      ),
    ).toEqual([
      {
        path: "/variables/{resource_type}/{resource_id}",
        method: "POST",
        permission: "{resource_type}:update",
      },
    ]);
  });
});

describe("hasOperationAuthHeader", () => {
  test("detects the authHeader parameter reference", () => {
    expect(
      hasOperationAuthHeader({
        parameters: [
          { $ref: "#/components/parameters/acceptHeader" },
          { $ref: "#/components/parameters/authHeader" },
        ],
      }),
    ).toBe(true);
  });

  test("returns false for public operations and malformed parameters", () => {
    expect(
      hasOperationAuthHeader({
        parameters: [{ $ref: "#/components/parameters/acceptHeader" }],
      }),
    ).toBe(false);
    expect(hasOperationAuthHeader({})).toBe(false);
    expect(hasOperationAuthHeader({ parameters: [null, "authHeader"] })).toBe(false);
  });
});
