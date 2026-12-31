"use client";

import { createCodeUsageGeneratorRegistry } from "fumadocs-openapi/requests/generators";
import { curl } from "fumadocs-openapi/requests/generators/curl";
import { createOpenAPIPage } from "fumadocs-openapi/ui";

import { EndpointExamples } from "@/components/endpoint-examples";
import { EndpointPermissions } from "@/components/endpoint-permissions";
import { MediaTypeNotice } from "@/components/media-type-notice";
import { getOperationPermissionEntries, hasOperationAuthHeader } from "@/lib/openapi-metadata";
import { generateSdkCodeUsages } from "@/lib/sdk-code-usages";
import { devopnessSchemaTransform } from "@/lib/schema-constraints";

/**
 * Registry of example code tabs shown in the API docs.
 *
 * We keep this separate so the docs only expose the example languages we
 * support and test.
 */
const codeUsages = createCodeUsageGeneratorRegistry();

codeUsages.add("curl", curl);

/**
 * Client wrapper for the generated OpenAPI page component.
 */
export const OpenAPIPage = createOpenAPIPage({
  codeUsages,
  generateCodeSamples: (options) => generateSdkCodeUsages(options),
  // Keep schema headers focused on the examples; generated TS types add noise.
  generateTypeScriptDefinitions: false,
  schemaUI: { transform: devopnessSchemaTransform, showExample: true },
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
      const mediaTypeNotice = (
        <MediaTypeNotice requestBody={operation.requestBody} responses={operation.responses} />
      );
      const bodySection = <div>{slots.body}</div>;

      return (
        <div className="flex flex-col gap-y-4 min-w-0 prose-no-margin">
          {slots.header}
          {slots.description}
          {slots.apiPlayground}
          {slots.authSchemes}
          {slots.parameters}
          {permissionsSection}
          {mediaTypeNotice}
          {bodySection}
          {slots.responses}
          {slots.callbacks}
          {examplesSection}
        </div>
      );
    },
  },
});
