// Preprocess the docs-only OpenAPI JSON before writing docs/openapi.json.
//
// The shared API spec stores description fields as file refs, so they must be
// inlined for the docs app. Fumadocs also derives Schema UI type labels from
// schema `title` (or a raw `$ref`) after upgrading OpenAPI 3.0 `nullable` to
// `anyOf`: without titles, dereferenced component schemas render as `object`,
// and component-level `nullable` can collide with a nullable reference into
// `object | null | null`. Titles and component nullability are therefore
// normalized here while keeping the output valid OpenAPI 3.0.
//
// Usage: node src/utils/preprocess-docs-spec.js <input-spec.json> <output-spec.json>

const fs = require("fs");
const path = require("path");

const descriptionsDir = path.join(__dirname, "./../../docs/spec/descriptions");

/**
 * Read every description file under the docs tree.
 *
 * We scan recursively because the spec can grow new nested folders later and
 * we do not want to update this script every time the tree changes.
 */
function readDescriptionFiles(dir, descriptionByPath, descriptionByName) {
  if (!fs.existsSync(dir)) {
    return;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const entryPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      readDescriptionFiles(entryPath, descriptionByPath, descriptionByName);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    const relativePath = path
      .relative(descriptionsDir, entryPath)
      .split(path.sep)
      .join("/");

    const content = fs.readFileSync(entryPath, "utf8");

    descriptionByPath.set(relativePath, content);
    descriptionByName.set(path.basename(entryPath), content);
  }
}

/** Detect the exact shape used for description references. */
function isDescriptionRef(value) {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    typeof value.$ref === "string" &&
    Object.keys(value).length === 1
  );
}

/** Resolve one description reference into plain text. */
function resolveDescription(ref, inputFilePath, descriptionByPath, descriptionByName) {
  const absoluteRefPath = path.normalize(path.join(path.dirname(inputFilePath), ref));
  const relativeRefPath = path
    .relative(descriptionsDir, absoluteRefPath)
    .split(path.sep)
    .join("/");
  const fileName = path.basename(absoluteRefPath);

  if (descriptionByPath.has(relativeRefPath)) {
    return descriptionByPath.get(relativeRefPath);
  }

  if (descriptionByName.has(fileName)) {
    return descriptionByName.get(fileName);
  }

  if (fs.existsSync(absoluteRefPath)) {
    return fs.readFileSync(absoluteRefPath, "utf8");
  }

  throw new Error(`Failed to resolve description reference: ${ref}`);
}

/** Walk the whole JSON tree and inline every description reference. */
function inlineDescriptions(node, inputFilePath, descriptionByPath, descriptionByName) {
  if (Array.isArray(node)) {
    return node.map((item) =>
      inlineDescriptions(item, inputFilePath, descriptionByPath, descriptionByName),
    );
  }

  if (!node || typeof node !== "object") {
    return node;
  }

  const resolvedNode = {};

  for (const [key, value] of Object.entries(node)) {
    if (key === "description" && isDescriptionRef(value)) {
      resolvedNode[key] = resolveDescription(
        value.$ref,
        inputFilePath,
        descriptionByPath,
        descriptionByName,
      );
      continue;
    }

    resolvedNode[key] = inlineDescriptions(
      value,
      inputFilePath,
      descriptionByPath,
      descriptionByName,
    );
  }

  return resolvedNode;
}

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
 * Title component schemas and move component-level nullability to its `$ref`
 * sites, preserving OpenAPI 3.0 validity and avoiding duplicate null variants
 * in Fumadocs' Schema UI.
 */
function normalizeComponentSchemas(document) {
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

const HTTP_METHODS = new Set(["get", "put", "post", "delete", "options", "head", "patch", "trace"]);
const PARAMETER_REF_PREFIX = "#/components/parameters/";

/** Resolve a local parameter reference to its shared component definition. */
function resolveParameter(param, document) {
  if (!param || typeof param.$ref !== "string" || !param.$ref.startsWith(PARAMETER_REF_PREFIX)) {
    return param;
  }
  const components = document.components;
  const parameters = components && typeof components === "object" ? components.parameters : undefined;
  const name = decodeURIComponent(param.$ref.slice(PARAMETER_REF_PREFIX.length));
  return parameters && typeof parameters === "object" ? parameters[name] : undefined;
}

/**
 * Copy parameter-level examples onto their inline schema so the docs Schema UI
 * displays them: it builds parameter cards from `param.schema` alone and ignores
 * OpenAPI 3.0's `param.example`, including for shared component parameters.
 */
function copyParameterExamplesToSchema(document) {
  const paths = document && typeof document === "object" ? document.paths : undefined;
  if (!paths || typeof paths !== "object") return document;

  for (const pathItem of Object.values(paths)) {
    if (!pathItem || typeof pathItem !== "object") continue;

    for (const [method, operation] of Object.entries(pathItem)) {
      if (!HTTP_METHODS.has(method.toLowerCase()) || !operation || typeof operation !== "object") {
        continue;
      }
      if (!Array.isArray(operation.parameters)) continue;

      for (const parameterRef of operation.parameters) {
        const param = resolveParameter(parameterRef, document);
        if (!param || typeof param !== "object" || param.example === undefined) continue;
        const schema = param.schema;
        if (!schema || typeof schema !== "object" || Array.isArray(schema) || schema.examples) {
          continue;
        }
        schema.examples = [param.example];
      }
    }
  }

  return document;
}

/** Preprocess a parsed spec for the docs app. */
function preprocessDocsSpec(input, inputFilePath = "") {
  const descriptionByPath = new Map();
  const descriptionByName = new Map();

  readDescriptionFiles(descriptionsDir, descriptionByPath, descriptionByName);
  const output = inlineDescriptions(input, inputFilePath, descriptionByPath, descriptionByName);
  return copyParameterExamplesToSchema(normalizeComponentSchemas(output));
}

function main() {
  const inputFilePath = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(__dirname, "./../../docs/build/spec.json");

  const outputFilePath = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.join(__dirname, "./../../docs/build/openapi.json");

  const input = JSON.parse(fs.readFileSync(inputFilePath, "utf8"));
  const output = preprocessDocsSpec(input, inputFilePath);
  const outputJson = `${JSON.stringify(output, null, 2)}\n`;

  fs.mkdirSync(path.dirname(outputFilePath), { recursive: true });
  fs.writeFileSync(outputFilePath, outputJson);

  console.log(`Specification written at '${outputFilePath}'`);
}

module.exports = { preprocessDocsSpec };

if (require.main === module) {
  main();
}
