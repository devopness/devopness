import { readFileSync } from "node:fs";
import { join } from "node:path";

const apisDir = join(__dirname, "..", "src", "api", "generated", "apis");

function readApi(fileName: string): string {
  return readFileSync(join(apisDir, fileName), "utf8");
}

test("generated JSDoc lists the required permissions from the spec", () => {
  expect(readApi("applications-api.ts")).toContain(
    "     * \n" +
      "     * @requiredPermissions\n" +
      "     * - `application:deploy`\n" +
      "     * - `application:read`\n"
  );
});

test("generated JSDoc marks dynamic permissions and explains placeholders", () => {
  const pipelines = readApi("pipelines-api.ts");

  expect(pipelines).toContain(
    "     * @requiredPermissions\n" +
      "     * - `{resource_type}:update` (dynamic)\n" +
      "     * \n" +
      "     *   Placeholders like `{...}` are resolved from the target resource at request time.\n"
  );
});

test("generated JSDoc states when no RBAC permissions are required", () => {
  expect(readApi("actions-api.ts")).toContain(
    "     * @requiredPermissions\n" +
      "     *   No RBAC permissions are required for this endpoint.\n"
  );
});

test("generated JSDoc omits the section for public endpoints", () => {
  const hooks = readApi("hooks-api.ts");
  const doc = hooks
    .slice(0, hooks.indexOf("public async triggerHook"))
    .split("/**")
    .pop() ?? "";

  expect(doc).not.toContain("@requiredPermissions");
});
