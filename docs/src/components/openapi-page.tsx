"use client";

import { createCodeUsageGeneratorRegistry } from "fumadocs-openapi/requests/generators";
import { curl } from "fumadocs-openapi/requests/generators/curl";
import { javascript } from "fumadocs-openapi/requests/generators/javascript";
import { python } from "fumadocs-openapi/requests/generators/python";
import { createOpenAPIPage } from "fumadocs-openapi/ui";

import { EndpointExamples } from "@/components/endpoint-examples";
import { EndpointPermissions } from "@/components/endpoint-permissions";
import { getOperationPermissionEntries, hasOperationAuthHeader } from "@/lib/openapi-metadata";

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
  // Keep schema headers focused on the examples; generated TS types add noise.
  generateTypeScriptDefinitions: false,
  // Disabled until the playground can clone free-form JSON bodies safely.
  // Upstream issue: https://github.com/fuma-nama/fumadocs/issues/3882
  // Upstream fix: https://github.com/fuma-nama/fumadocs/pull/3883
  playground: { enabled: false },
  content: {
    // Keep one reading column and give request/response examples their own H2
    // so readers can find and link to them.
    renderOperationLayout(slots, { path, method, operation }) {
      const permissions = getOperationPermissionEntries(operation, path, method);
      const permissionsSection = (
        <EndpointPermissions
          entries={permissions}
          hasAuthHeader={hasOperationAuthHeader(operation)}
        />
      );

      const examplesSection = <EndpointExamples example={slots.apiExample} />;

      return (
        <div className="flex flex-col gap-y-4 min-w-0 prose-no-margin">
          {slots.header}
          {slots.description}
          {slots.apiPlayground}
          {slots.authSchemes}
          {slots.parameters}
          {permissionsSection}
          <div>{slots.body}</div>
          {slots.responses}
          {slots.callbacks}
          {examplesSection}
        </div>
      );
    },
  },
});
