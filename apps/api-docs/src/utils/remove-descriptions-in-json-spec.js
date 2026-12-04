// Build the OpenAPI JSON file for the Dredd test runner.
//
// The shared API Spec stores description fields as file refs so the source
// tree stays maintainable. Dredd requires `description` to be a string, so the
// reference objects are removed before the spec is consumed.
//
// The removal is done with a JSON-aware traversal instead of a regex, so only
// exact description references are dropped and real descriptions (plain
// strings, typed schemas or `$ref` objects with sibling keys) are preserved,
// no matter where they appear in the document.

const fs = require("fs");
const path = require("path");

const filePath = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(__dirname, "./../../docs/build/spec.json");
const fileName = path.basename(filePath);

let input = "";
try {
  input = fs.readFileSync(filePath, "utf8");
} catch (error) {
  console.error(
    "ERROR:",
    "File `" + fileName + "` not found.",
    "Please run `npm run api-build-spec` and `npm run api-convert-spec-to-json`, then try again."
  );
  process.exit(1);
}

/**
 * Detect the exact shape used for description references.
 *
 * We only remove plain `{ "$ref": "..." }` values. Anything else is kept as
 * is so unrelated JSON fields are never rewritten by mistake.
 */
function isDescriptionRef(value) {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    typeof value.$ref === "string" &&
    Object.keys(value).length === 1
  );
}

/**
 * Recursively drop description references from one JSON node.
 *
 * Objects and arrays are traversed depth first; primitives are returned
 * unchanged. Keys other than `description` are always kept.
 */
function removeDescriptionRefs(node) {
  if (Array.isArray(node)) {
    return node.map(removeDescriptionRefs);
  }

  if (node !== null && typeof node === "object") {
    // A null-prototype object is required so a legitimate JSON property
    // named `__proto__` is preserved as an own key instead of triggering
    // JavaScript's special prototype setter.
    const cleaned = Object.create(null);
    for (const [key, value] of Object.entries(node)) {
      if (key === "description" && isDescriptionRef(value)) {
        continue;
      }

      cleaned[key] = removeDescriptionRefs(value);
    }
    return cleaned;
  }

  return node;
}

try {
  const output = JSON.stringify(removeDescriptionRefs(JSON.parse(input)), null, 2);
  fs.writeFileSync(filePath, output);
  console.log("Successfully removed descriptions from `" + fileName + "`");
} catch (error) {
  console.error(error);
}
