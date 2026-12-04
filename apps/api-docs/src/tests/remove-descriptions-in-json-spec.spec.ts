import { spawnSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";

const scriptPath = path.join(__dirname, "..", "utils", "remove-descriptions-in-json-spec.js");

const createdTempDirs: string[] = [];

afterEach(() => {
  for (const dirPath of createdTempDirs) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
  createdTempDirs.length = 0;
});

function runScript(targetPath: string): { status: number | null; stderr: string; stdout: string } {
  const result = spawnSync(process.execPath, [scriptPath, targetPath], { encoding: "utf8" });
  return { status: result.status, stderr: result.stderr, stdout: result.stdout };
}

function createTempSpecFile(content: string): string {
  const dirPath = fs.mkdtempSync(path.join(os.tmpdir(), "remove-descriptions-"));
  createdTempDirs.push(dirPath);
  const filePath = path.join(dirPath, "spec.json");
  fs.writeFileSync(filePath, content, "utf8");
  return filePath;
}

describe("remove-descriptions-in-json-spec CLI", () => {
  test("removes exact description $ref objects, including nested and array positions", () => {
    const input = {
      openapi: "3.0.0",
      info: {
        title: "Devopness API",
        description: { $ref: "../spec/descriptions/api.md" },
      },
      paths: {
        "/users": {
          get: {
            description: { $ref: "../spec/descriptions/users.md" },
            responses: {},
          },
        },
      },
      tags: [
        { name: "users", description: { $ref: "../spec/descriptions/users.md" } },
        { name: "servers" },
      ],
      nested: {
        deep: {
          description: { $ref: "../spec/descriptions/deep.md" },
          value: 42,
        },
      },
    };

    const filePath = createTempSpecFile(JSON.stringify(input, null, 2));
    const result = runScript(filePath);

    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Successfully removed descriptions");

    const output = JSON.parse(fs.readFileSync(filePath, "utf8"));
    expect(output).toEqual({
      openapi: "3.0.0",
      info: { title: "Devopness API" },
      paths: {
        "/users": {
          get: {
            responses: {},
          },
        },
      },
      tags: [{ name: "users" }, { name: "servers" }],
      nested: {
        deep: { value: 42 },
      },
    });
  });

  test("removes a description $ref object in the final property position", () => {
    const input = {
      paths: {
        "/servers": {
          get: {
            summary: "List servers",
            description: { $ref: "../spec/descriptions/servers.md" },
          },
        },
      },
    };

    const filePath = createTempSpecFile(JSON.stringify(input, null, 2));
    const result = runScript(filePath);

    expect(result.status).toBe(0);
    const output = JSON.parse(fs.readFileSync(filePath, "utf8"));
    expect(output).toEqual({
      paths: {
        "/servers": {
          get: {
            summary: "List servers",
          },
        },
      },
    });
  });

  test("preserves description objects that are not exact $ref references", () => {
    const input = {
      schemas: {
        Server: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: { type: "string" },
            },
            tags: {
              type: "array",
              description: { type: "array", items: { type: "string" } },
            },
          },
        },
      },
      info: {
        description: { $ref: "../spec/descriptions/api.md", title: "extra sibling key" },
      },
    };

    const filePath = createTempSpecFile(JSON.stringify(input, null, 2));
    const result = runScript(filePath);

    expect(result.status).toBe(0);
    const output = JSON.parse(fs.readFileSync(filePath, "utf8"));
    expect(output).toEqual(input);
  });

  test("preserves plain string descriptions", () => {
    const input = {
      info: {
        title: "Devopness API",
        description: "Devopness API documentation",
      },
      paths: {
        "/users": {
          get: {
            summary: "List users",
            description: "Returns all users",
          },
        },
      },
    };

    const filePath = createTempSpecFile(JSON.stringify(input, null, 2));
    const result = runScript(filePath);

    expect(result.status).toBe(0);
    const output = JSON.parse(fs.readFileSync(filePath, "utf8"));
    expect(output).toEqual(input);
  });

  test("writes the result in place and preserves unrelated JSON content", () => {
    const input = {
      openapi: "3.0.0",
      "x-keep-me": { nested: [1, "two", null, true] },
      description: { $ref: "../spec/descriptions/root.md" },
    };

    const filePath = createTempSpecFile(JSON.stringify(input, null, 2));
    const result = runScript(filePath);

    expect(result.status).toBe(0);
    const rawOutput = fs.readFileSync(filePath, "utf8");
    expect(JSON.parse(rawOutput)).toEqual({
      openapi: "3.0.0",
      "x-keep-me": { nested: [1, "two", null, true] },
    });
    expect(rawOutput).toContain('"x-keep-me"');
  });

  test("exits with an error when the input file does not exist", () => {
    const missingPath = path.join(os.tmpdir(), "remove-descriptions-does-not-exist.json");
    fs.rmSync(missingPath, { force: true });

    const result = runScript(missingPath);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("not found");
    expect(result.stderr).toContain("`remove-descriptions-does-not-exist.json`");
  });

  test("preserves a literal __proto__ property while removing exact $ref descriptions", () => {
    // Built from a raw string so the fixture genuinely contains an own
    // `__proto__` key, which an object literal could not express.
    const inputString = `{\n  "openapi": "3.0.0",\n  "info": {\n    "title": "Devopness API",\n    "description": { "$ref": "../spec/descriptions/api.md" }\n  },\n  "__proto__": {\n    "polluted": true,\n    "deep": { "value": [1, 2, 3] }\n  }\n}`;

    const input = JSON.parse(inputString);
    expect(Object.prototype.hasOwnProperty.call(input, "__proto__")).toBe(true);

    const filePath = createTempSpecFile(inputString);
    const result = runScript(filePath);

    expect(result.status).toBe(0);

    const output = JSON.parse(fs.readFileSync(filePath, "utf8"));
    expect(Object.prototype.hasOwnProperty.call(output, "__proto__")).toBe(true);
    expect(output.__proto__).toEqual({
      polluted: true,
      deep: { value: [1, 2, 3] },
    });
    expect(output.info).toEqual({ title: "Devopness API" });
  });
});
