// Prepare the docs-only OpenAPI JSON for Fumadocs' Schema UI.
//
// Fumadocs derives type labels from schema `title` (or a raw `$ref`) after
// upgrading OpenAPI 3.0 `nullable` to `anyOf`. Without titles, dereferenced
// component schemas render as `object`, and component-level `nullable` can
// collide with a nullable reference into `object | null | null`.
// This transform stays valid OpenAPI 3.0: it titles component schemas and
// moves component-level `nullable` to its `$ref` usage sites, letting
// Fumadocs generate a single null variant at load time.

function hasNullBranch(branches) {
  return (
    Array.isArray(branches) &&
    branches.some((branch) => branch && typeof branch === "object" && branch.type === "null")
  );
}

function getNullableComponentName(ref, nullableComponentNames) {
  if (typeof ref !== "string") return undefined;
  const match = /^#\/components\/schemas\/(.+)$/.exec(ref);
  if (!match) return undefined;
  const name = decodeURIComponent(match[1]);
  return nullableComponentNames.has(name) ? name : undefined;
}

/**
 * Return a normalized copy of the OpenAPI 3.0 document used by the docs site.
 *
 * Component schemas gain `title: <name>` and lose `nullable: true`; references
 * to those components receive `nullable: true` instead, preserving nullability
 * without emitting OpenAPI 3.1-only syntax.
 */
function normalizeDocsOpenApiSpec(document) {
  if (!document || typeof document !== "object" || Array.isArray(document)) return document;

  const components = document.components;
  const schemas = components && typeof components === "object" ? components.schemas : undefined;
  const nullableComponentNames = new Set();

  if (schemas && typeof schemas === "object" && !Array.isArray(schemas)) {
    for (const [name, schema] of Object.entries(schemas)) {
      if (schema && typeof schema === "object" && !Array.isArray(schema) && schema.nullable === true) {
        nullableComponentNames.add(name);
      }
    }
    // Keep component nullability in a set before clearing it below so the walk
    // can transfer it to every reference site.
    for (const [name, schema] of Object.entries(schemas)) {
      if (!schema || typeof schema !== "object" || Array.isArray(schema)) continue;
      if (schema.title === undefined) schema.title = name;
      delete schema.nullable;
    }
  }

  const visited = new Set();

  function walk(node, insideNullableUnion = false) {
    if (!node || typeof node !== "object" || visited.has(node)) return;
    visited.add(node);

    if (Array.isArray(node)) {
      for (const item of node) walk(item, insideNullableUnion);
      return;
    }

    const unionKey = Array.isArray(node.anyOf)
      ? "anyOf"
      : Array.isArray(node.oneOf)
        ? "oneOf"
        : undefined;
    const nullableUnion =
      unionKey !== undefined && (hasNullBranch(node[unionKey]) || node.nullable === true);

    for (const [key, value] of Object.entries(node)) {
      walk(value, insideNullableUnion || (nullableUnion && (key === "anyOf" || key === "oneOf")));
    }

    if (typeof node.$ref === "string" && !insideNullableUnion) {
      if (getNullableComponentName(node.$ref, nullableComponentNames) !== undefined) {
        node.nullable = true;
      }
    }
  }

  walk(document);

  return document;
}

module.exports = { normalizeDocsOpenApiSpec };
