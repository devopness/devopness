/**
 * Reads metadata from OpenAPI operations rendered by the custom Fumadocs API
 * page layout (`docs/src/components/openapi-page.tsx`).
 *
 * The bundled `docs/openapi.json` carries Devopness vendor extensions such as
 * `x-devopness-permissions` (the flat, effective RBAC permission list exported
 * by the API). A private generic field reader keeps future `x-devopness-*`
 * extensions on this same boundary instead of adding a file per extension.
 */

/**
 * One effective permission required by an OpenAPI operation on the API
 * reference page. `path` and `method` keep the operation's origin when entries
 * are collected across multiple operations.
 */
export interface EndpointPermissionEntry {
  /** OpenAPI path template, e.g. `/applications/{application_id}`. */
  path: string;
  /** Uppercase HTTP method, e.g. `DELETE`. */
  method: string;
  /** Entry from `x-devopness-permissions`, including dynamic placeholders. */
  permission: string;
}

/**
 * Read a field or `x-devopness-*` vendor extension from an OpenAPI operation
 * object. Returns `undefined` when absent so callers can tell a missing
 * contract field from an explicitly empty value.
 */
function getOperationField<T = unknown>(operation: unknown, name: string): T | undefined {
  const fields = operation as Record<string, unknown> | null | undefined;
  return fields?.[name] as T | undefined;
}

/**
 * Read the flat permission list exported by the API from an OpenAPI operation
 * object, used when rendering the operation inside the custom API page layout.
 * Returns `null` when the contract extension is absent so a missing list is
 * never presented to readers as "no permissions required".
 */
export function getOperationPermissionEntries(
  operation: unknown,
  path: string,
  method: string,
): EndpointPermissionEntry[] | null {
  const permissions = getOperationField(operation, "x-devopness-permissions");
  if (!Array.isArray(permissions)) return null;

  const entries: EndpointPermissionEntry[] = [];
  for (const permission of permissions) {
    if (typeof permission !== "string" || permission.length === 0) continue;

    entries.push({
      path,
      method: method.toUpperCase(),
      permission,
    });
  }

  return entries;
}

/**
 * Check whether the operation declares the `authHeader` parameter.
 * Used to tell authenticated endpoints with no RBAC permissions apart from
 * public ones when deciding whether to show an empty-permissions note.
 */
export function hasOperationAuthHeader(operation: unknown): boolean {
  const parameters = getOperationField<unknown[]>(operation, "parameters");
  if (!Array.isArray(parameters)) return false;

  return parameters.some(
    (parameter) =>
      typeof parameter === "object" &&
      parameter !== null &&
      "$ref" in parameter &&
      parameter.$ref === "#/components/parameters/authHeader",
  );
}
