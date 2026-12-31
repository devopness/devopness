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
export type SdkCodeSample = Pick<InlineCodeUsageGenerator, "id" | "lang" | "label" | "source">;

/** Placeholder for the personal access token used in all examples. */
const PAT_PLACEHOLDER = "{YOUR_DEVOPNESS_PAT_HERE}";

/** Labels shown in the API reference language selector. */
const JS_LABEL = "JS/TS SDK";
const PYTHON_LABEL = "Python SDK";
const PYTHON_ASYNC_LABEL = "Python SDK (async)";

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

[PAT]
[ARGS]

const config: SdkServices.ConfigurationOptions = { apiToken };
const devopness = new DevopnessApiClient(config);

const response = await [CALL]([ARG_NAMES]);

console.log(response.data);`;

/** Copy-and-paste template for the synchronous Python SDK. */
const PYTHON_TEMPLATE = `from devopness import DevopnessClient, DevopnessClientConfig
[MODEL_IMPORTS]

[PAT]
[ARGS]

config = DevopnessClientConfig(api_token=api_token)
devopness = DevopnessClient(config)

response = [CALL]([ARG_NAMES])

print(response.data)`;

/** Copy-and-paste template for the asynchronous Python SDK. */
const PYTHON_ASYNC_TEMPLATE = `import asyncio
from devopness import DevopnessClientAsync, DevopnessClientConfig
[MODEL_IMPORTS]


async def main():
[PAT]
[ARGS]

    config = DevopnessClientConfig(api_token=api_token)
    async with DevopnessClientAsync(config) as devopness:
        response = await [CALL]([ARG_NAMES])

        print(response.data)


asyncio.run(main())`;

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
 * Build the JavaScript/TypeScript SDK example for one operation.
 *
 * @param entry - Parsed JS SDK call entry.
 * @returns Copy-and-paste code with typed variables.
 */
function buildJsSnippet(entry: SdkCallEntry): string {
  const args = parseArgs(entry.args);
  const argsSection = args
    .map((arg) => {
      const typed = typedPlaceholder(arg.type, false);
      if (typed) {
        return `const ${arg.name}: ${typed.annotation} = ${typed.value};`;
      }
      return `const ${arg.name} = "${arg.name}";`;
    })
    .join("\n");

  return renderTemplate(JS_TEMPLATE, {
    PAT: `const apiToken = "${PAT_PLACEHOLDER}";`,
    ARGS: argsSection,
    CALL: entry.call,
    ARG_NAMES: args.map((arg) => arg.name).join(", "),
  });
}

/**
 * Build the Python SDK example for one operation, sync or async.
 *
 * @param entry - Parsed Python SDK call entry.
 * @param asyncMode - Whether to render the async client variant.
 * @returns Copy-and-paste code with typed variables.
 */
function buildPythonSnippet(entry: SdkCallEntry, asyncMode: boolean): string {
  const args = parseArgs(entry.args);
  const indent = asyncMode ? "    " : "";
  const models = Array.from(
    new Set(
      args
        .map((arg) => modelForType(arg.type, true))
        .filter((model): model is string => model !== undefined),
    ),
  ).sort();

  const argsSection = args
    .map((arg) => {
      const typed = typedPlaceholder(arg.type, true);
      if (typed) {
        return `${indent}${arg.name}: ${typed.annotation} = ${typed.value}`;
      }
      return `${indent}${arg.name} = "${arg.name}"`;
    })
    .join("\n");

  return renderTemplate(asyncMode ? PYTHON_ASYNC_TEMPLATE : PYTHON_TEMPLATE, {
    MODEL_IMPORTS: models.length > 0 ? `from devopness.models import ${models.join(", ")}` : "",
    PAT: `${indent}api_token = "${PAT_PLACEHOLDER}"`,
    ARGS: argsSection,
    CALL: entry.call,
    ARG_NAMES: args.map((arg) => arg.name).join(", "),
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
export function generateSdkCodeSamples(operationId: string | undefined): SdkCodeSample[] {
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
      build: (entry: SdkCallEntry) => buildPythonSnippet(entry, false),
    },
    {
      id: "sdk-python-async",
      label: PYTHON_ASYNC_LABEL,
      lang: "python",
      entry: pythonCalls[operationId],
      build: (entry: SdkCallEntry) => buildPythonSnippet(entry, true),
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
