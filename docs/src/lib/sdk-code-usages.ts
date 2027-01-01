import { dereference, sample } from "@fumadocs/json-schema";
import type { InlineCodeUsageGenerator } from "fumadocs-openapi/requests/generators";
import { getRaw } from "@scalar/json-magic/magic-proxy";

import jsCallsTxt from "../_data/sdk-js-calls.txt?raw";
import pythonCallsTxt from "../_data/sdk-python-calls.txt?raw";

/** One SDK call entry parsed from `SDK_CALLS.txt`. */
export interface SdkCallEntry {
  method: string;
  path: string;
  call: string;
  args: string[];
}

/** A static, copy-and-paste SDK code example shown in the API reference. */
export type SdkCodeSample = Pick<InlineCodeUsageGenerator, "id" | "lang" | "label"> & {
  source: string;
};

/** Operation fields needed to build example values, matching the cURL generator's input. */
export interface CodeSampleOperation {
  operationId?: string;
  parameters?: unknown[];
  requestBody?: unknown;
}

/** Options passed by `createOpenAPIPage().generateCodeSamples`. */
export interface CodeSampleOptions {
  path: string;
  operation: CodeSampleOperation;
  method: string;
  pathItem?: CodeSampleOperation;
}

/** Placeholder for the personal access token used inline in client config. */
const PAT_PLACEHOLDER = "{YOUR_DEVOPNESS_PAT_HERE}";

/** Labels shown in the API reference language selector. */
const JS_LABEL = "JS/TS SDK";
const PYTHON_LABEL = "Python SDK";

/** Built-in type names that are not SDK models. */
const BUILTIN_TYPES = new Set([
  "Any",
  "bool",
  "bytes",
  "dict",
  "float",
  "int",
  "list",
  "None",
  "object",
  "str",
]);

/** Capitalized `typing` generics emitted by openapi-generator, mapped to built-ins. */
const PYTHON_BUILTIN_GENERICS: Record<string, string> = {
  Dict: "dict",
  List: "list",
  Set: "set",
  Tuple: "tuple",
  Type: "type",
};

/** Copy-and-paste template for the JavaScript/TypeScript SDK. */
const JS_TEMPLATE = `import { DevopnessApiClient, SdkModels, SdkServices } from "@devopness/sdk-js";

const config: SdkServices.ConfigurationOptions = { apiToken: "${PAT_PLACEHOLDER}" };
const devopness = new DevopnessApiClient(config);

[ARGS]

const response = [CALL];

console.log(response.data);`;

/** Copy-and-paste template for the synchronous Python SDK. */
const PYTHON_TEMPLATE = `from devopness import DevopnessClient, DevopnessClientConfig
[MODEL_IMPORTS]

config = DevopnessClientConfig(api_token="${PAT_PLACEHOLDER}")
devopness = DevopnessClient(config)

[ARGS]

response = [CALL]

print(response.data)`;

/**
 * Parse an `SDK_CALLS.txt` file into an operationId-keyed map.
 *
 * @param content - Plain-text contents of a generated SDK call map.
 * @returns Call entries keyed by operationId.
 */
export function parseSdkCalls(content: string): Record<string, SdkCallEntry> {
  const entries: Record<string, SdkCallEntry> = {};

  for (const line of content.split("\n")) {
    if (line.length === 0 || line.startsWith("#")) {
      continue;
    }
    const fields = line.split(";");
    if (fields.length !== 5) {
      throw new Error(`Expected 5 semicolon-separated fields in SDK_CALLS.txt: ${line}`);
    }
    const [operationId, method, path, call, argsText] = fields;
    if (Object.hasOwn(entries, operationId)) {
      throw new Error(`Duplicate operationId ${operationId} in SDK_CALLS.txt`);
    }
    entries[operationId] = {
      method,
      path,
      call,
      args: argsText.length > 0 ? argsText.split(", ") : [],
    };
  }

  return entries;
}

/**
 * Load call entries without breaking the docs build when a map is malformed.
 *
 * @param content - Plain-text contents of a generated SDK call map.
 * @param label - SDK name used in the warning message.
 * @returns Parsed entries, or an empty map.
 */
function loadCalls(content: string, label: string): Record<string, SdkCallEntry> {
  try {
    return parseSdkCalls(content);
  } catch (error) {
    console.warn(`[SDK code usages] Ignoring ${label} call map:`, error);
    return {};
  }
}

const jsCalls = loadCalls(jsCallsTxt, "JavaScript SDK");
const pythonCalls = loadCalls(pythonCallsTxt, "Python SDK");

/** One parsed argument from an `SDK_CALLS.txt` entry. */
interface ParsedArg {
  name: string;
  location: string;
  required: string;
  type: string;
}

/**
 * Parse the `name:in:required:type` arguments of a call entry.
 *
 * @param args - Raw argument descriptors.
 * @returns Parsed argument objects.
 */
function parseArgs(args: string[]): ParsedArg[] {
  return args.map((arg) => {
    const [name, location, required, rawType] = arg.split(":");
    const type = rawType.replace(/^Optional\[(.+)\]$/, "$1 | None");
    return { name, location, required, type };
  });
}

/**
 * Find the SDK model name carried by an argument type, if any.
 *
 * @param type - Generated type annotation from the SDK signature.
 * @param plain - Whether to prefer the `<Model>Plain` TypedDict (Python).
 * @returns Model name, or undefined for primitive arguments.
 */
function modelForType(type: string, plain: boolean): string | undefined {
  const members = type.split(" | ").map((member) => member.trim());
  if (plain) {
    const plainModel = members.find((member) => member.endsWith("Plain"));
    if (plainModel) return plainModel;
  }
  return members.find((member) => /^[A-Z]\w*$/.test(member) && !BUILTIN_TYPES.has(member));
}

/** Example values for one operation, derived the same way as the cURL generator. */
interface ExampleValues {
  parameters: Record<string, unknown>;
  body?: unknown;
}

/**
 * Pick the first explicit example value from a dereferenced OpenAPI node.
 *
 * @param node - Parameter or media type object resolved through the magic proxy.
 * @returns Raw example value, or undefined.
 */
function pickExample(node: Record<string, unknown>): unknown {
  if (Object.hasOwn(node, "example")) {
    return getRaw(node.example);
  }
  const examples = node.examples;
  if (examples && typeof examples === "object") {
    for (const item of Object.values(examples)) {
      const dereferenced = dereference(item);
      if (dereferenced && typeof dereferenced === "object") {
        const value = Object.hasOwn(dereferenced, "dataValue")
          ? getRaw(dereferenced.dataValue)
          : getRaw(dereferenced.value);
        if (value !== undefined) return value;
      }
    }
  }
  return undefined;
}

/**
 * Build parameter and body example values using `@fumadocs/json-schema`'s
 * `sample()`, the same data model used by the cURL examples.
 *
 * @param options - Operation fields from `createOpenAPIPage`.
 * @returns Parameter examples keyed by `in:name` and the body example.
 */
function exampleValuesFor(options: CodeSampleOptions): ExampleValues {
  const parameters: Record<string, unknown> = {};
  const list = [...(options.operation.parameters ?? []), ...(options.pathItem?.parameters ?? [])];

  for (const raw of list) {
    const param = dereference(raw) as Record<string, unknown>;
    if (!param || typeof param !== "object") continue;
    const location = String(param.in);
    const name = String(param.name);
    const key = `${location}:${name}`;
    if (Object.hasOwn(parameters, key)) continue;

    const explicit = pickExample(param);
    const schema = param.schema ? dereference(param.schema) : undefined;
    const value =
      explicit !== undefined
        ? explicit
        : schema && typeof schema === "object"
          ? sample(schema)
          : undefined;
    if (value !== undefined) parameters[key] = value;
  }

  const requestBody = dereference(options.operation.requestBody) as Record<string, unknown>;
  let body: unknown;
  if (requestBody && typeof requestBody === "object") {
    const content = requestBody.content as Record<string, unknown> | undefined;
    if (content && typeof content === "object") {
      const mediaType =
        "application/json" in content ? "application/json" : Object.keys(content)[0];
      if (mediaType) {
        const media = dereference(content[mediaType]) as Record<string, unknown>;
        if (media && typeof media === "object") {
          const explicit = pickExample(media);
          const schema = media.schema ? dereference(media.schema) : undefined;
          body =
            explicit !== undefined
              ? explicit
              : schema && typeof schema === "object"
                ? sample(schema, { skipReadOnly: true, skipNonRequired: true })
                : undefined;
        }
      }
    }
  }

  return { parameters, body };
}

/**
 * Format a JSON value as an indented source literal for JS/TS or Python.
 *
 * @param value - Example value.
 * @param python - Whether the target language is Python.
 * @param indent - Prefix for nested lines.
 * @returns Source literal.
 */
function formatValue(value: unknown, python: boolean, indent: string): string {
  if (value === null) return python ? "None" : "null";
  if (value === true) return python ? "True" : "true";
  if (value === false) return python ? "False" : "false";
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((item) => `${indent}${formatValue(item, python, indent)}`);
    return `[\n${items.join(",\n")}\n]`;
  }
  if (typeof value === "object") {
    const entries = Object.entries(value);
    if (entries.length === 0) return "{}";
    const lines = entries.map(
      ([key, item]) => `${indent}${JSON.stringify(key)}: ${formatValue(item, python, indent)}`,
    );
    return `{\n${lines.join(",\n")}\n}`;
  }
  return JSON.stringify(value);
}

/**
 * Replace named `[SECTION]` placeholders in a code template.
 *
 * @param template - Template with `[SECTION]` markers.
 * @param sections - Replacement text keyed by section name.
 * @returns Rendered snippet ending with a newline.
 */
function renderTemplate(template: string, sections: Record<string, string>): string {
  let result = template;
  for (const [name, value] of Object.entries(sections)) {
    result = result.replaceAll(`[${name}]`, value);
  }
  return `${result.trimEnd()}\n`;
}

/**
 * Format an SDK call expression, breaking arguments onto separate lines.
 *
 * @param call - Full SDK call path.
 * @param names - Argument names in signature order.
 * @param indent - Indentation for argument lines.
 * @returns Formatted call expression.
 */
function formatCall(call: string, names: string[], indent: string): string {
  if (names.length === 0) return `${call}()`;
  const lines = names.map((name) => `${indent}${name},`);
  return `${call}(\n${lines.join("\n")}\n)`;
}

/**
 * Convert a generated camelCase argument name to the spec's snake_case name.
 *
 * @param name - Generated argument name.
 * @returns Snake-case parameter name.
 */
function toSnakeCase(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
}

/**
 * Find the example value matching a generated SDK argument.
 *
 * @param arg - Parsed SDK argument.
 * @param values - Operation example values.
 * @returns Example value, or undefined.
 */
function valueForArg(arg: ParsedArg, values: ExampleValues): unknown {
  if (arg.location === "body") return values.body;
  const key = `${arg.location}:${toSnakeCase(arg.name)}`;
  if (Object.hasOwn(values.parameters, key)) return values.parameters[key];
  const directKey = `${arg.location}:${arg.name}`;
  return values.parameters[directKey];
}

/**
 * Build the JavaScript/TypeScript SDK example for one operation.
 *
 * @param entry - Parsed JS SDK call entry.
 * @param values - Example values shared with the cURL generator.
 * @returns Copy-and-paste code with valid typed values.
 */
function buildJsSnippet(entry: SdkCallEntry, values: ExampleValues): string {
  const args = parseArgs(entry.args);
  const names = args.map((arg) => arg.name);
  const argsSection = args
    .map((arg) => {
      const model = modelForType(arg.type, false);
      const annotation = model ? `SdkModels.${model}` : arg.type;
      const example = valueForArg(arg, values);
      const value =
        example !== undefined ? formatValue(example, false, "  ") : JSON.stringify(arg.name);
      return `const ${arg.name}: ${annotation} = ${value};`;
    })
    .join("\n");

  return renderTemplate(JS_TEMPLATE, {
    ARGS: argsSection,
    CALL: `await ${formatCall(entry.call, names, "  ")}`,
  });
}

/**
 * Rewrite generated `typing` annotations into built-in PEP 585 syntax.
 *
 * The generated examples do not import `typing`, so capitalized generics such
 * as `Dict[str,object]` would raise `NameError` when copied and run.
 *
 * @param type - Generated type annotation from the Python SDK signature.
 * @returns Annotation that needs no `typing` imports.
 */
function pythonAnnotation(type: string): string {
  return type
    .replace(
      /\b(Dict|List|Set|Tuple|Type)\[/g,
      (_, name: string) => `${PYTHON_BUILTIN_GENERICS[name]}[`,
    )
    .replace(
      /\[([^[\]]+)\]/g,
      (_, args: string) =>
        `[${args
          .split(",")
          .map((part) => part.trim())
          .join(", ")}]`,
    )
    .replace(/\bOptional\[([^[\]]+)\]/g, "$1 | None")
    .replace(/\bUnion\[([^[\]]+)\]/g, (_, union: string) =>
      union
        .split(",")
        .map((part) => part.trim())
        .join(" | "),
    );
}

/**
 * Build the synchronous Python SDK example for one operation.
 *
 * @param entry - Parsed Python SDK call entry.
 * @param values - Example values shared with the cURL generator.
 * @returns Copy-and-paste code with valid typed values.
 */
function buildPythonSnippet(entry: SdkCallEntry, values: ExampleValues): string {
  const args = parseArgs(entry.args);
  const names = args.map((arg) => arg.name);
  const models = Array.from(
    new Set(
      args
        .map((arg) => modelForType(arg.type, true))
        .filter((model): model is string => model !== undefined),
    ),
  ).sort();

  const argsSection = args
    .map((arg) => {
      const model = modelForType(arg.type, true);
      const annotation = pythonAnnotation(model ?? arg.type);
      const example = valueForArg(arg, values);
      const value =
        example !== undefined ? formatValue(example, true, "    ") : JSON.stringify(arg.name);
      return `${arg.name}: ${annotation} = ${value}`;
    })
    .join("\n");

  return renderTemplate(PYTHON_TEMPLATE, {
    MODEL_IMPORTS: models.length > 0 ? `from devopness.models import ${models.join(", ")}` : "",
    ARGS: argsSection,
    CALL: formatCall(entry.call, names, "    "),
  });
}

/**
 * Generate the SDK code usage tabs for an OpenAPI operation.
 *
 * A failure while rendering one SDK tab emits a warning and skips that tab.
 *
 * @param options - Operation fields from `createOpenAPIPage`.
 * @returns Static code usage generators, or an empty list when none could be built.
 */
export function generateSdkCodeUsages(options: CodeSampleOptions): SdkCodeSample[] {
  const operationId = options.operation.operationId;
  if (!operationId) return [];

  let values: ExampleValues;
  try {
    values = exampleValuesFor(options);
  } catch (error) {
    console.warn(`[SDK code usages] Cannot build example values for ${operationId}:`, error);
    return [];
  }

  const samples: SdkCodeSample[] = [];
  const candidates = [
    {
      id: "sdk-js",
      label: JS_LABEL,
      lang: "js",
      entry: jsCalls[operationId],
      build: buildJsSnippet,
    },
    {
      id: "sdk-python",
      label: PYTHON_LABEL,
      lang: "python",
      entry: pythonCalls[operationId],
      build: buildPythonSnippet,
    },
  ];

  for (const candidate of candidates) {
    if (!candidate.entry) continue;
    try {
      samples.push({
        id: candidate.id,
        lang: candidate.lang,
        label: candidate.label,
        source: candidate.build(candidate.entry, values),
      });
    } catch (error) {
      console.warn(`[SDK code usages] Skipping ${candidate.label} for ${operationId}:`, error);
    }
  }

  return samples;
}
