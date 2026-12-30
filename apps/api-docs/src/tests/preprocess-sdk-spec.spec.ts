import { spawnSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";

const scriptPath = path.join(__dirname, "..", "utils", "preprocess-sdk-spec.js");
const { preprocessSpec } = require(scriptPath);

const createdTempDirs: string[] = [];

afterEach(() => {
  for (const dirPath of createdTempDirs) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
  createdTempDirs.length = 0;
});

function createTempSpecFile(spec: unknown): string {
  const dirPath = fs.mkdtempSync(path.join(os.tmpdir(), "preprocess-spec-"));
  createdTempDirs.push(dirPath);
  const filePath = path.join(dirPath, "spec.json");
  fs.writeFileSync(filePath, JSON.stringify(spec, null, 2), "utf8");
  return filePath;
}

function makeSpec(operation: unknown): Record<string, unknown> {
  return { paths: { "/example": { get: operation } } };
}

describe("preprocess-sdk-spec", () => {
  test("converts static permissions into doc entries without mutating the input", () => {
    const operation = { "x-devopness-permissions": ["application:delete", "application:read"] };
    const original = makeSpec(operation);

    const derived = preprocessSpec(original);

    expect(derived.paths["/example"].get["x-devopness-permissions"]).toEqual({
      entries: [
        { name: "application:delete", is_dynamic: false },
        { name: "application:read", is_dynamic: false },
      ],
      has_dynamic: false,
    });
    expect(operation["x-devopness-permissions"]).toEqual([
      "application:delete",
      "application:read",
    ]);
  });

  test("flags dynamic placeholder permissions", () => {
    const derived = preprocessSpec(
      makeSpec({ "x-devopness-permissions": ["{resource_type}:update"] })
    );

    expect(derived.paths["/example"].get["x-devopness-permissions"]).toEqual({
      entries: [{ name: "{resource_type}:update", is_dynamic: true }],
      has_dynamic: true,
    });
  });

  test("only treats complete {placeholder} tokens as dynamic", () => {
    const derived = preprocessSpec(
      makeSpec({ "x-devopness-permissions": ["application:{verb"] })
    );

    expect(derived.paths["/example"].get["x-devopness-permissions"]).toEqual({
      entries: [{ name: "application:{verb", is_dynamic: false }],
      has_dynamic: false,
    });
  });

  test("keeps [] and marks public endpoints", () => {
    const derived = preprocessSpec(makeSpec({ "x-devopness-permissions": [] }));

    expect(derived.paths["/example"].get["x-devopness-permissions"]).toEqual([]);
    expect(derived.paths["/example"].get["x-devopness-public-endpoint"]).toBe(true);
    expect(
      derived.paths["/example"].get["x-devopness-no-rbac-permissions"]
    ).toBeUndefined();
  });

  test("flags authenticated endpoints with [] without marking them public", () => {
    const derived = preprocessSpec(
      makeSpec({
        "x-devopness-permissions": [],
        parameters: [{ $ref: "#/components/parameters/authHeader" }],
      })
    );

    expect(derived.paths["/example"].get["x-devopness-permissions"]).toEqual([]);
    expect(
      derived.paths["/example"].get["x-devopness-no-rbac-permissions"]
    ).toBe(true);
    expect(
      derived.paths["/example"].get["x-devopness-public-endpoint"]
    ).toBeUndefined();
  });

  test("leaves a missing permissions field without no-RBAC or public flags", () => {
    const derived = preprocessSpec(makeSpec({}));

    expect(
      derived.paths["/example"].get["x-devopness-permissions"]
    ).toBeUndefined();
    expect(
      derived.paths["/example"].get["x-devopness-no-rbac-permissions"]
    ).toBeUndefined();
    expect(
      derived.paths["/example"].get["x-devopness-public-endpoint"]
    ).toBeUndefined();
  });

  test("CLI rewrites the spec idempotently", () => {
    const filePath = createTempSpecFile(
      makeSpec({ "x-devopness-permissions": ["application:read"] })
    );

    const first = spawnSync(process.execPath, [scriptPath, filePath], {
      encoding: "utf8",
    });
    expect(first.status).toBe(0);
    const firstOutput = fs.readFileSync(filePath, "utf8");

    const second = spawnSync(process.execPath, [scriptPath, filePath], {
      encoding: "utf8",
    });
    expect(second.status).toBe(0);
    expect(fs.readFileSync(filePath, "utf8")).toBe(firstOutput);
  });

  test("CLI reports invalid JSON without rewriting the spec", () => {
    const dirPath = fs.mkdtempSync(path.join(os.tmpdir(), "preprocess-spec-"));
    createdTempDirs.push(dirPath);
    const filePath = path.join(dirPath, "spec.json");
    const invalid = "{ not valid json";
    fs.writeFileSync(filePath, invalid, "utf8");

    const result = spawnSync(process.execPath, [scriptPath, filePath], {
      encoding: "utf8",
    });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("cannot read JSON");
    expect(fs.readFileSync(filePath, "utf8")).toBe(invalid);
  });
});
