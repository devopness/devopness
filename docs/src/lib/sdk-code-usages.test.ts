import { describe, expect, it } from "vitest";

import {
  generateSdkCodeUsages,
  parseSdkCalls,
  type CodeSampleOptions,
} from "@/lib/sdk-code-usages";

const addApplicationOptions: CodeSampleOptions = {
  path: "/environments/{environment_id}/applications",
  method: "post",
  operation: {
    operationId: "addEnvironmentApplication",
    parameters: [
      {
        in: "path",
        name: "environment_id",
        example: 123,
        schema: { type: "integer" },
      },
    ],
    requestBody: {
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: [
              "name",
              "engine_version",
              "framework",
              "programming_language",
              "repository",
              "credential_id",
              "default_branch",
            ],
            properties: {
              name: { type: "string" },
              engine_version: { type: "string" },
              framework: { type: "string" },
              programming_language: { type: "string" },
              repository: { type: "string" },
              credential_id: { type: "integer" },
              default_branch: { type: "string" },
            },
          },
        },
      },
    },
  },
};

const getHookOptions: CodeSampleOptions = {
  path: "/hooks/{hook_type}/{hook_id}",
  method: "get",
  operation: {
    operationId: "getHook",
    parameters: [
      { in: "path", name: "hook_type", schema: { type: "string", enum: ["incoming", "outgoing"] } },
      { in: "path", name: "hook_id", example: "hook-123", schema: { type: "string" } },
    ],
  },
};

describe("parseSdkCalls", () => {
  it("parses headers and semicolon-separated entries", () => {
    const content = [
      "# Devopness SDK call paths",
      "addEnvironmentApplication;POST;/environments/{environment_id}/applications;devopness.applications.addEnvironmentApplication;environmentId:path:1:number, applicationEnvironmentCreate:body:1:ApplicationEnvironmentCreate",
      "getUserMe;GET;/users/me;devopness.users.getUserMe;",
      "",
    ].join("\n");

    expect(parseSdkCalls(content)).toEqual({
      addEnvironmentApplication: {
        method: "POST",
        path: "/environments/{environment_id}/applications",
        call: "devopness.applications.addEnvironmentApplication",
        args: [
          "environmentId:path:1:number",
          "applicationEnvironmentCreate:body:1:ApplicationEnvironmentCreate",
        ],
      },
      getUserMe: {
        method: "GET",
        path: "/users/me",
        call: "devopness.users.getUserMe",
        args: [],
      },
    });
  });

  it("rejects malformed lines", () => {
    expect(() => parseSdkCalls("broken;line")).toThrow(/5 semicolon-separated fields/);
  });
});

describe("generateSdkCodeUsages", () => {
  it("returns the JS/TS and Python tabs with cURL example values and valid typed variables", () => {
    const samples = generateSdkCodeUsages(addApplicationOptions);
    expect(samples.map((sample) => sample.label)).toEqual(["JS/TS SDK", "Python SDK"]);
    expect(new Set(samples.map((sample) => sample.id)).size).toBe(2);

    const [js, python] = samples;
    expect(js.source).toContain(
      'const config: SdkServices.ConfigurationOptions = { apiToken: "{YOUR_DEVOPNESS_PAT_HERE}" };',
    );
    expect(js.source).toContain("const devopness = new DevopnessApiClient(config);");
    expect(js.source).toContain("const environmentId: number = 123;");
    expect(js.source).toContain(
      "const applicationEnvironmentCreate: SdkModels.ApplicationEnvironmentCreate = {\n" +
        '  "name": "string",\n' +
        '  "engine_version": "string",\n' +
        '  "framework": "string",\n' +
        '  "programming_language": "string",\n' +
        '  "repository": "string",\n' +
        '  "credential_id": 0,\n' +
        '  "default_branch": "string"\n' +
        "};",
    );
    expect(js.source).toContain(
      "const response = await devopness.applications.addEnvironmentApplication(\n" +
        "  environmentId,\n" +
        "  applicationEnvironmentCreate,\n" +
        ");",
    );
    expect(js.source.indexOf("new DevopnessApiClient")).toBeLessThan(
      js.source.indexOf("const environmentId"),
    );
    expect(js.source).not.toContain(" as ");

    expect(python.source).toContain(
      "from devopness.models import ApplicationEnvironmentCreatePlain",
    );
    expect(python.source).toContain('api_token="{YOUR_DEVOPNESS_PAT_HERE}"');
    expect(python.source).toContain("environment_id: int = 123");
    expect(python.source).toContain(
      "application_environment_create: ApplicationEnvironmentCreatePlain = {\n" +
        '    "name": "string",\n' +
        '    "engine_version": "string",\n' +
        '    "framework": "string",\n' +
        '    "programming_language": "string",\n' +
        '    "repository": "string",\n' +
        '    "credential_id": 0,\n' +
        '    "default_branch": "string"\n' +
        "}",
    );
    expect(python.source).toContain(
      "response = devopness.applications.add_environment_application(\n" +
        "    environment_id,\n" +
        "    application_environment_create,\n" +
        ")",
    );
    expect(python.source.indexOf("DevopnessClient(config)")).toBeLessThan(
      python.source.indexOf("environment_id:"),
    );
  });

  it("uses allowed enum values from the cURL data model", () => {
    const samples = generateSdkCodeUsages(getHookOptions);
    const js = samples.find((sample) => sample.id === "sdk-js")?.source ?? "";
    const python = samples.find((sample) => sample.id === "sdk-python")?.source ?? "";

    expect(js).toContain('const hookType: SdkModels.HookTypeParam = "incoming";');
    expect(js).toContain('const hookId: string = "hook-123";');
    expect(python).toContain('hook_type: HookTypeParamPlain = "incoming"');
    expect(python).toContain('hook_id: str = "hook-123"');
  });

  it("uses built-in Python generics in triggerHook without typing imports", () => {
    const samples = generateSdkCodeUsages({
      path: "/hooks/{hook_id}/trigger",
      method: "post",
      operation: {
        operationId: "triggerHook",
        parameters: [
          {
            in: "path",
            name: "hook_id",
            example: "2ab973e1-9528-4d67-aff0-209d74975830",
            schema: { type: "string" },
          },
        ],
        requestBody: {
          content: {
            "application/json": {
              schema: { type: "object", additionalProperties: true },
            },
          },
        },
      },
    });
    const python = samples.find((sample) => sample.id === "sdk-python")?.source ?? "";

    expect(python).toContain('hook_id: str = "2ab973e1-9528-4d67-aff0-209d74975830"');
    expect(python).toContain("request_body: dict[str, object] = {}");
    expect(python).toContain("response = devopness.hooks.trigger_hook(\n");
    expect(python).not.toContain("Dict[");
    expect(python).not.toContain("from typing import");
  });

  it("returns no samples for operations not exposed by the SDKs", () => {
    expect(
      generateSdkCodeUsages({
        path: "/x",
        method: "get",
        operation: { operationId: "nonExistentOperation" },
      }),
    ).toEqual([]);
  });
});
