"use client";

import { Heading } from "fumadocs-ui/components/heading";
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
    // Keep one reading column and give request/response examples their own H2
    // so readers can find and link to them.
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
          <section className="devopness-examples flex min-w-0 flex-col gap-y-4">
            <div className="flex flex-wrap items-center gap-2 mt-10 mb-3 first:mt-0">
              <Heading as="h2" id="examples" className="my-0!">
                Examples
              </Heading>
            </div>
            {slots.apiExample}
          </section>
        </div>
      );
    },
  },
});
