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
const JS_LABEL = "Devopness JS/TS SDK";
const PYTHON_LABEL = "Devopness Python SDK";
const PYTHON_ASYNC_LABEL = "Devopness Python SDK (async)";

/** Copy-and-paste template for the JavaScript/TypeScript SDK. */
const JS_TEMPLATE = `import { DevopnessApiClient } from "@devopness/sdk-js";

[PAT]
[ARGS]

const config = { apiToken };
const devopness = new DevopnessApiClient(config);

const response = await [CALL]([ARG_NAMES]);

console.log(response.data);`;

/** Copy-and-paste template for the synchronous Python SDK. */
const PYTHON_TEMPLATE = `from devopness import DevopnessClient, DevopnessClientConfig

[PAT]
[ARGS]

config = DevopnessClientConfig(api_token=api_token)
devopness = DevopnessClient(config)

response = [CALL]([ARG_NAMES])

print(response.data)`;

/** Copy-and-paste template for the asynchronous Python SDK. */
const PYTHON_ASYNC_TEMPLATE = `import asyncio
from devopness import DevopnessClientAsync, DevopnessClientConfig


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

/**
 * Turn a generated SDK argument name into a placeholder for copy-and-paste code.
 *
 * @param argName - Argument name from the generated SDK method signature.
 * @returns Placeholder string such as `{YOUR_ENVIRONMENT_ID_HERE}`.
 */
export function placeholderForArg(argName: string): string {
  const upper = argName.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toUpperCase();
  return `{YOUR_${upper}_HERE}`;
}

/**
 * Extract argument names from an `SDK_CALLS.txt` args entry.
 *
 * @param args - Entries in `name:in:required:type` form.
 * @returns Argument names in the generated method signature order.
 */
function argNames(args: string[]): string[] {
  return args.map((arg) => arg.split(":")[0]);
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
 * @returns Copy-and-paste code with placeholder variables.
 */
function buildJsSnippet(entry: SdkCallEntry): string {
  const names = argNames(entry.args);
  const argsSection = names
    .map((name) => `const ${name} = "${placeholderForArg(name)}";`)
    .join("\n");

  return renderTemplate(JS_TEMPLATE, {
    PAT: `const apiToken = "${PAT_PLACEHOLDER}";`,
    ARGS: argsSection,
    CALL: entry.call,
    ARG_NAMES: names.join(", "),
  });
}

/**
 * Build the synchronous Python SDK example for one operation.
 *
 * @param entry - Parsed Python SDK call entry.
 * @returns Copy-and-paste code with placeholder variables.
 */
function buildPythonSnippet(entry: SdkCallEntry): string {
  const names = argNames(entry.args);
  const argsSection = names.map((name) => `${name} = "${placeholderForArg(name)}"`).join("\n");

  return renderTemplate(PYTHON_TEMPLATE, {
    PAT: `api_token = "${PAT_PLACEHOLDER}"`,
    ARGS: argsSection,
    CALL: entry.call,
    ARG_NAMES: names.join(", "),
  });
}

/**
 * Build the asynchronous Python SDK example for one operation.
 *
 * @param entry - Parsed Python SDK call entry.
 * @returns Copy-and-paste code with placeholder variables.
 */
function buildPythonAsyncSnippet(entry: SdkCallEntry): string {
  const names = argNames(entry.args);
  const argsSection = names.map((name) => `    ${name} = "${placeholderForArg(name)}"`).join("\n");

  return renderTemplate(PYTHON_ASYNC_TEMPLATE, {
    PAT: `    api_token = "${PAT_PLACEHOLDER}"`,
    ARGS: argsSection,
    CALL: entry.call,
    ARG_NAMES: names.join(", "),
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
      build: buildPythonSnippet,
    },
    {
      id: "sdk-python-async",
      label: PYTHON_ASYNC_LABEL,
      lang: "python",
      entry: pythonCalls[operationId],
      build: buildPythonAsyncSnippet,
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
