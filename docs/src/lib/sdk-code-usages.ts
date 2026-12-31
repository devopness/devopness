import type { InlineCodeUsageGenerator } from "fumadocs-openapi/requests/generators";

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
    const [name, location, required, type] = arg.split(":");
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

/**
 * Return an explicit type annotation and empty literal for non-primitive args.
 *
 * @param type - Generated type annotation from the SDK signature.
 * @param python - Whether the target language is Python.
 * @returns Type annotation and initial value, or undefined for primitives.
 */
function typedPlaceholder(
  type: string,
  python: boolean,
): { annotation: string; value: string } | undefined {
  const model = modelForType(type, python);
  if (model) {
    return { annotation: python ? model : `SdkModels.${model}`, value: "{}" };
  }
  if (/^dict\b/.test(type) || /^Record\b/.test(type)) {
    return {
      annotation: python ? "dict[str, object]" : "Record<string, unknown>",
      value: "{}",
    };
  }
  if (/^list\b/.test(type) || /^Array\b/.test(type) || type.endsWith("[]")) {
    return { annotation: python ? "list[object]" : "unknown[]", value: "[]" };
  }
  return undefined;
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
 * @param closeIndent - Indentation for the closing parenthesis.
 * @param prefix - Optional `await ` prefix.
 * @returns Formatted call expression.
 */
function formatCall(
  call: string,
  names: string[],
  indent: string,
  closeIndent: string,
  prefix = "",
): string {
  if (names.length === 0) return `${prefix}${call}()`;
  const lines = names.map((name) => `${indent}${name},`);
  return `${prefix}${call}(\n${lines.join("\n")}\n${closeIndent})`;
}

/**
 * Pick a type-appropriate placeholder value for scalar arguments.
 *
 * @param type - Generated type from the SDK signature.
 * @param name - Argument name used as the string placeholder.
 * @param python - Whether the target language is Python.
 * @returns Literal placeholder value.
 */
function scalarValue(type: string, name: string, python: boolean): string {
  const base = type.replace(/\s*\|\s*(None|null)/g, "").trim();
  if (base === "int" || base === "number") return "1";
  if (base === "float") return "1.0";
  if (base === "bool" || base === "boolean") return python ? "False" : "false";
  return `"${name}"`;
}

/**
 * Build the JavaScript/TypeScript SDK example for one operation.
 *
 * @param entry - Parsed JS SDK call entry.
 * @returns Copy-and-paste code with typed variables.
 */
function buildJsSnippet(entry: SdkCallEntry): string {
  const args = parseArgs(entry.args);
  const names = args.map((arg) => arg.name);
  const argsSection = args
    .map((arg) => {
      const typed = typedPlaceholder(arg.type, false);
      if (typed) {
        // Assert the placeholder instead of inventing enum or required-field values.
        const value =
          arg.location === "body"
            ? `{} as ${typed.annotation}`
            : `"${arg.name}" as ${typed.annotation}`;
        return `const ${arg.name} = ${value};`;
      }
      return `const ${arg.name}: ${arg.type} = ${scalarValue(arg.type, arg.name, false)};`;
    })
    .join("\n");

  return renderTemplate(JS_TEMPLATE, {
    ARGS: argsSection,
    CALL: formatCall(entry.call, names, "  ", "", "await "),
  });
}

/**
 * Build the synchronous Python SDK example for one operation.
 *
 * @param entry - Parsed Python SDK call entry.
 * @returns Copy-and-paste code with typed variables.
 */
function buildPythonSnippet(entry: SdkCallEntry): string {
  const args = parseArgs(entry.args);
  const names = args.map((arg) => arg.name);
  const models = Array.from(
    new Set(
      args
        .filter((arg) => arg.location === "body")
        .map((arg) => modelForType(arg.type, true))
        .filter((model): model is string => model !== undefined),
    ),
  ).sort();

  const argsSection = args
    .map((arg) => {
      const typed = typedPlaceholder(arg.type, true);
      if (typed) {
        if (arg.location === "body") {
          return `${arg.name}: ${typed.annotation} = {}`;
        }
        return `${arg.name} = "${arg.name}"`;
      }
      return `${arg.name}: ${arg.type} = ${scalarValue(arg.type, arg.name, true)}`;
    })
    .join("\n");

  return renderTemplate(PYTHON_TEMPLATE, {
    MODEL_IMPORTS: models.length > 0 ? `from devopness.models import ${models.join(", ")}` : "",
    ARGS: argsSection,
    CALL: formatCall(entry.call, names, "    ", ""),
  });
}

/**
 * Generate the SDK code usage tabs for an OpenAPI operation.
 *
 * A failure while rendering one SDK tab emits a warning and skips that tab.
 *
 * @param operationId - Operation ID from the OpenAPI document.
 * @returns Static code usage generators, or an empty list when none could be built.
 */
export function generateSdkCodeUsages(operationId: string | undefined): SdkCodeSample[] {
  if (!operationId) return [];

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
        source: candidate.build(candidate.entry),
      });
    } catch (error) {
      console.warn(`[SDK code usages] Skipping ${candidate.label} for ${operationId}:`, error);
    }
  }

  return samples;
}
