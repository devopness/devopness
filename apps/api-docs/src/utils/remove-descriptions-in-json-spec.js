// Remove file-backed description objects because SDK generation expects description text.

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
