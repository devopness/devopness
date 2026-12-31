import { describe, expect, it } from "vitest";

import { generateSdkCodeUsages, parseSdkCalls } from "@/lib/sdk-code-usages";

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
  it("returns the JS/TS and Python tabs with typed args, inline PAT and multiline calls", () => {
    const samples = generateSdkCodeUsages("addEnvironmentApplication");
    expect(samples?.map((sample) => sample.label)).toEqual(["JS/TS SDK", "Python SDK"]);
    expect(new Set(samples?.map((sample) => sample.id)).size).toBe(2);

    const [js, python] = samples ?? [];
    const jsSource = String(js?.source ?? "");
    const pythonSource = String(python?.source ?? "");
    expect(js?.source).toContain(
      'import { DevopnessApiClient, SdkModels, SdkServices } from "@devopness/sdk-js";',
    );
    expect(js?.source).toContain('apiToken: "{YOUR_DEVOPNESS_PAT_HERE}"');
    expect(js?.source).toContain("const devopness = new DevopnessApiClient(config);");
    expect(js?.source).toContain("const environmentId: number = 1;");
    expect(js?.source).toContain(
      "const applicationEnvironmentCreate: SdkModels.ApplicationEnvironmentCreate = {};",
    );
    expect(js?.source).toContain(
      "const response = await devopness.applications.addEnvironmentApplication(\n" +
        "  environmentId,\n" +
        "  applicationEnvironmentCreate,\n" +
        ");",
    );
    expect(jsSource.indexOf("new DevopnessApiClient")).toBeLessThan(
      jsSource.indexOf("const environmentId"),
    );

    expect(python?.source).toContain(
      "from devopness.models import ApplicationEnvironmentCreatePlain",
    );
    expect(python?.source).toContain('api_token="{YOUR_DEVOPNESS_PAT_HERE}"');
    expect(python?.source).toContain("devopness = DevopnessClient(config)");
    expect(python?.source).toContain("environment_id: int = 1");
    expect(python?.source).toContain(
      "application_environment_create: ApplicationEnvironmentCreatePlain = {}",
    );
    expect(python?.source).toContain(
      "response = devopness.applications.add_environment_application(\n" +
        "    environment_id,\n" +
        "    application_environment_create,\n" +
        ")",
    );
    expect(pythonSource.indexOf("DevopnessClient(config)")).toBeLessThan(
      pythonSource.indexOf("environment_id:"),
    );
  });

  it("returns no samples for operations not exposed by the SDKs", () => {
    expect(generateSdkCodeUsages("nonExistentOperation")).toEqual([]);
    expect(generateSdkCodeUsages(undefined)).toEqual([]);
  });
});
