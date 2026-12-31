import { describe, expect, it } from "vitest";

import { generateSdkCodeSamples, parseSdkCalls } from "@/lib/sdk-code-usages";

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

describe("generateSdkCodeSamples", () => {
  it("returns the three SDK tabs with PAT placeholder and typed model variables", () => {
    const samples = generateSdkCodeSamples("addEnvironmentApplication");
    expect(samples?.map((sample) => sample.label)).toEqual([
      "JS/TS SDK",
      "Python SDK",
      "Python SDK (async)",
    ]);
    expect(new Set(samples?.map((sample) => sample.id)).size).toBe(3);

    const [js, python, pythonAsync] = samples ?? [];
    expect(js?.source).toContain(
      'import { DevopnessApiClient, SdkModels, SdkServices } from "@devopness/sdk-js";',
    );
    expect(js?.source).toContain('const apiToken = "{YOUR_DEVOPNESS_PAT_HERE}";');
    expect(js?.source).toContain('const environmentId = "environmentId";');
    expect(js?.source).toContain(
      "const applicationEnvironmentCreate: SdkModels.ApplicationEnvironmentCreate = {};",
    );
    expect(js?.source).toContain("const config: SdkServices.ConfigurationOptions = { apiToken };");
    expect(js?.source).toContain("const devopness = new DevopnessApiClient(config);");
    expect(js?.source).toContain("await devopness.applications.addEnvironmentApplication(");

    expect(python?.source).toContain(
      "from devopness.models import ApplicationEnvironmentCreatePlain",
    );
    expect(python?.source).toContain('api_token = "{YOUR_DEVOPNESS_PAT_HERE}"');
    expect(python?.source).toContain('environment_id = "environment_id"');
    expect(python?.source).toContain(
      "application_environment_create: ApplicationEnvironmentCreatePlain = {}",
    );
    expect(python?.source).toContain("DevopnessClientConfig(api_token=api_token)");
    expect(python?.source).toContain("devopness = DevopnessClient(config)");
    expect(python?.source).not.toContain("with DevopnessClient");
    expect(python?.source).toContain("devopness.applications.add_environment_application(");

    expect(pythonAsync?.source).toContain(
      "from devopness.models import ApplicationEnvironmentCreatePlain",
    );
    expect(pythonAsync?.source).toContain("DevopnessClientConfig(api_token=api_token)");
    expect(pythonAsync?.source).toContain(
      "await devopness.applications.add_environment_application(",
    );
    expect(pythonAsync?.source).toContain("asyncio.run(main())");
  });

  it("returns no samples for operations not exposed by the SDKs", () => {
    expect(generateSdkCodeSamples("nonExistentOperation")).toEqual([]);
    expect(generateSdkCodeSamples(undefined)).toEqual([]);
  });
});
