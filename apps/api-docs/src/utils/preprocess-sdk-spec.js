/**
 * Preprocess the shared SDK spec before SDK generation.
 *
 * OpenAPI Generator copies operation-level `x-*` fields into Mustache's
 * `vendorExtensions`, but templates cannot detect placeholders in permission
 * strings. This transforms `x-devopness-permissions` in place for the SDK copy
 * of the spec: `[]` means no RBAC permissions, and non-empty lists become the
 * docstring entries plus a `has_dynamic` flag. Public endpoints get
 * `x-devopness-public-endpoint: true` so templates omit the section.
 *
 * The API's own specs keep the original flat string list untouched.
 *
 * Usage: node src/utils/preprocess-sdk-spec.js <path-to-spec.json>
 */

const fs = require("fs");
const path = require("path");

const HTTP_METHODS = new Set([
  "get",
  "put",
  "post",
  "delete",
  "options",
  "head",
  "patch",
  "trace",
]);

// Fields already exported by the API in the generated spec (read-only inputs).
// The API expands RBAC requirements into this flat list, so it is the sole
// source of truth for what SDK docstrings document.
const API_PERMISSIONS_FIELD = "x-devopness-permissions";
// An endpoint with this shared header and `[]` permissions is authenticated
// but needs no RBAC permission, unlike a public endpoint.
const API_AUTH_HEADER_REF = "#/components/parameters/authHeader";
// Dynamic permissions from the API carry `{resource_type}` / `{operation}`
// placeholders that docstrings must explain to callers.
const API_PLACEHOLDER_PATTERN = /\{[^}]+\}/;

// Marks endpoints with neither authentication nor RBAC requirements so SDK
// templates omit the permissions section for them.
const PUBLIC_ENDPOINT_FIELD = "x-devopness-public-endpoint";
// Mustache's inverted section cannot distinguish `[]` from a missing
// `x-devopness-permissions`, so an explicit flag avoids claiming "no RBAC" for
// an unknown contract.
const NO_RBAC_PERMISSIONS_FIELD = "x-devopness-no-rbac-permissions";

/** Apply `update` to every OpenAPI operation object in `spec`. */
function forEachOperation(spec, update) {
  const paths = spec.paths;
  if (!paths || typeof paths !== "object") return;

  for (const pathItem of Object.values(paths)) {
    if (!pathItem || typeof pathItem !== "object") continue;

    for (const method of HTTP_METHODS) {
      const operation = pathItem[method];
      if (operation && typeof operation === "object") update(operation);
    }
  }
}

function hasAuthHeader(operation) {
  const parameters = operation.parameters;
  if (!Array.isArray(parameters)) return false;

  return parameters.some(
    (parameter) =>
      parameter !== null &&
      typeof parameter === "object" &&
      parameter.$ref === API_AUTH_HEADER_REF
  );
}

/** Transform the flat permission list into docstring-ready metadata. */
function addPermissionDocMetadata(spec) {
  forEachOperation(spec, (operation) => {
    const permissions = operation[API_PERMISSIONS_FIELD];
    if (!Array.isArray(permissions)) {
      if (permissions === undefined) {
        // A missing contract is never presented as an explicit empty list.
        delete operation[PUBLIC_ENDPOINT_FIELD];
        delete operation[NO_RBAC_PERMISSIONS_FIELD];
      }
      // Otherwise the field was already derived by an earlier run.
      return;
    }

    if (
      permissions.length > 0 &&
      permissions.every((p) => typeof p === "string" && p.length > 0)
    ) {
      // Mustache needs one truthy object to enter once, then a list to iterate.
      operation[API_PERMISSIONS_FIELD] = {
        entries: permissions.map((name) => ({
          name,
          is_dynamic: API_PLACEHOLDER_PATTERN.test(name),
        })),
        has_dynamic: permissions.some((name) =>
          API_PLACEHOLDER_PATTERN.test(name)
        ),
      };
      delete operation[PUBLIC_ENDPOINT_FIELD];
      delete operation[NO_RBAC_PERMISSIONS_FIELD];
      return;
    }

    if (permissions.length > 0) {
      // Malformed entries are not treated as an explicit empty list.
      delete operation[PUBLIC_ENDPOINT_FIELD];
      delete operation[NO_RBAC_PERMISSIONS_FIELD];
      return;
    }

    if (hasAuthHeader(operation)) {
      // `[]` stays `[]` and the explicit flag renders the no-RBAC note.
      delete operation[PUBLIC_ENDPOINT_FIELD];
      operation[NO_RBAC_PERMISSIONS_FIELD] = true;
      return;
    }

    operation[PUBLIC_ENDPOINT_FIELD] = true;
    delete operation[NO_RBAC_PERMISSIONS_FIELD];
  });
}

const transformers = [addPermissionDocMetadata];

/** Return a preprocessed copy of `spec`. Register new SDK transformations in `transformers`. */
function preprocessSpec(spec) {
  const result = structuredClone(spec);
  for (const transform of transformers) transform(result);
  return result;
}

module.exports = { preprocessSpec };

if (require.main === module) {
  const filePath = process.argv[2] ? path.resolve(process.argv[2]) : null;
  if (!filePath) {
    console.error("Usage: node src/utils/preprocess-sdk-spec.js <path-to-spec.json>");
    process.exit(1);
  }

  let input;
  try {
    input = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.error(
      `ERROR: cannot read JSON from \`${path.basename(filePath)}\`:`,
      error.message
    );
    process.exit(1);
  }

  const output = JSON.stringify(preprocessSpec(input), null, 2);
  fs.writeFileSync(filePath, output);
  console.log(`Preprocessed \`${path.basename(filePath)}\` for SDK generation`);
}
