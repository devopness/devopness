"use client";

import { createCodeUsageGeneratorRegistry } from "fumadocs-openapi/requests/generators";
import { curl } from "fumadocs-openapi/requests/generators/curl";
import { javascript } from "fumadocs-openapi/requests/generators/javascript";
import { python } from "fumadocs-openapi/requests/generators/python";
import { createOpenAPIPage } from "fumadocs-openapi/ui";

/**
 * Registry of example code tabs shown in the API docs.
 *
 * We keep this separate so the docs only expose the example languages we
 * support and test.
 */
const codeUsages = createCodeUsageGeneratorRegistry();

codeUsages.add("curl", curl);
// TODO: Add custom generators so these examples use the Devopness SDK
// instead of raw JS and Python.
codeUsages.add("js", javascript);
codeUsages.add("python", python);

/**
 * Client wrapper for the generated OpenAPI page component.
 */
export const OpenAPIPage = createOpenAPIPage({
  codeUsages,
  // Disabled until the playground can clone free-form JSON bodies safely.
  // Upstream issue: https://github.com/fuma-nama/fumadocs/issues/3882
  // Upstream fix: https://github.com/fuma-nama/fumadocs/pull/3883
  playground: { enabled: false },
  content: {
    // Keep one reading column and give the request/response examples their own
    // H2 below the contract sections so they are easy to find and link to.
    renderOperationLayout(slots) {
      return (
        <div className="flex flex-col gap-y-4 min-w-0 prose-no-margin">
          {slots.header}
          {slots.description}
          {slots.apiPlayground}
          {slots.authSchemes}
          {slots.parameters}
          {slots.body}
          {slots.responses}
          {slots.callbacks}
          <section id="examples" className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mt-10 mb-3 first:mt-0">
              <h2 id="examples-heading" className="my-0!">
                Examples
              </h2>
            </div>
            {slots.apiExample}
          </section>
        </div>
      );
    },
  },
});
