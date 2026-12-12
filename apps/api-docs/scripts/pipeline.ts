// Single entry point for the API docs pipeline.
// Stages are separate commands so contributors and AI agents can run one step
// when debugging instead of guessing which npm script chains which tool.

const { execFileSync, spawnSync } = require("node:child_process");
const {
  copyFileSync,
  existsSync,
  readFileSync,
  statSync,
  writeFileSync,
} = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const specFile = "docs/build/api-docs-output.yaml";
const dreddSpecFile = "docs/build/api-docs-output-v2.yaml";

/**
 * Size budget for the generated single-file docs page.
 * The limit was raised when the spec outgrew the original 2 MB cap; a further
 * jump should be reviewed before the limit is raised again.
 */
const maxSpecSizeMb = 15;

/**
 * Names accepted as the first CLI argument.
 *
 * Keeping the names in one type makes an unknown stage fail before a tool starts.
 */
type Stage =
  | "build"
  | "dev"
  | "spec"
  | "json"
  | "dredd"
  | "site"
  | "size"
  | "sync"
  | "test:api";

/**
 * Resolves a tool to its installed binary when one exists.
 *
 * npm adds dev dependencies to PATH for npm scripts, but a direct
 * `node scripts/pipeline.ts ...` call does not.
 *
 * @param name Tool name as declared in devDependencies.
 * @returns The local binary path, or the tool name when it is already on PATH.
 */
function bin(name: string): string {
  const local = path.join(
    root,
    "node_modules",
    ".bin",
    process.platform === "win32" ? `${name}.cmd` : name,
  );

  return existsSync(local) ? local : name;
}

/**
 * Runs a tool from the package root and stops the pipeline if it fails.
 *
 * @param command Tool name, resolved through {@link bin}.
 * @param args Arguments forwarded to the tool.
 */
function run(command: string, args: string[] = []): void {
  const result = spawnSync(bin(command), args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

/**
 * Produces the validated OpenAPI document that every other stage consumes.
 *
 * The generated YAML files are checked in, so this stage can run without
 * access to the API source repository.
 */
function buildSpec(): void {
  copyFileSync(
    path.join(root, "docs/spec/auto-generated/data-models.yaml"),
    path.join(root, "docs/spec/data-models.yaml"),
  );

  copyFileSync(
    path.join(root, "docs/spec/auto-generated/paths.yaml"),
    path.join(root, "docs/spec/paths.yaml"),
  );

  run("npm", ["run", "typecheck"]);

  run("node", ["build/checkTagsUsage.js"]);

  run("node", ["build/checkModelsReferences.js"]);

  run("node", ["build/buildApiSpec.js"]);

  run("swagger-cli", ["validate", specFile]);
}

/**
 * Converts the validated document to the JSON form shared with SDKs.
 *
 * The output has no trailing newline so it matches the committed artifact.
 */
function buildJson(): void {
  const { load } = require("js-yaml");
  const document = load(readFileSync(path.join(root, specFile), "utf8"));

  writeFileSync(
    path.join(root, "docs/build/spec.json"),
    JSON.stringify(document, null, 2),
  );
}

/**
 * Produces the Swagger 2 document that Dredd can read.
 *
 * Dredd does not support OpenAPI 3 for this spec, so conversion stays in the
 * pipeline until the test runner can consume the v3 document.
 */
function buildDreddSpec(): void {
  const converted = execFileSync(
    bin("api-spec-converter"),
    [
      "--from=openapi_3",
      "--to=swagger_2",
      "--syntax=yaml",
      "--order=alpha",
      specFile,
    ],
    {
      cwd: root,
      encoding: "utf8",
      // api-spec-converter writes the full document to stdout; the current spec
      // is about 0.7 MB, so this leaves headroom while still bounding the buffer.
      maxBuffer: 128 * 1024 * 1024,
    },
  );

  writeFileSync(path.join(root, dreddSpecFile), converted);

  run("node", ["src/utils/create-dredd-compatible-openapi-v2.js"]);
}

/**
 * Renders the static documentation page from the validated spec.
 */
function buildSite(): void {
  run("redoc-cli", [
    "build",
    specFile,
    "--title",
    "Devopness API Docs",
    "--output",
    "public/index.html",
    "-t",
    "docs/template.hbs",
  ]);
}

/**
 * Fails the build when the generated page outgrows the size budget.
 */
function checkSize(): void {
  const sizeMb = statSync(path.join(root, "public/index.html")).size / (1024 * 1024);

  console.log(
    `index.html size: ${sizeMb.toFixed(1)}MB (max: ${maxSpecSizeMb}MB)`,
  );

  if (sizeMb > maxSpecSizeMb) process.exit(1);
}

/**
 * Regenerates the shared spec artifacts used by the SDKs and the docs site.
 *
 * Both outputs come from the same validated document so they cannot drift apart.
 */
function syncSharedSpec(): void {
  buildSpec();

  buildJson();

  const specJson = path.join(root, "docs/build/spec.json");
  const sdkSpec = path.join(root, "..", "..", "packages/sdks/common/spec.json");
  const docsSpec = path.join(root, "..", "..", "docs/openapi.json");

  writeFileSync(sdkSpec, readFileSync(specJson));

  run("node", ["src/utils/remove-descriptions-in-json-spec.js", sdkSpec]);

  run("node", ["src/utils/resolve-descriptions-in-json-spec.js", specJson, docsSpec]);
}

/**
 * Builds the spec and serves the documentation locally on port 9090.
 */
function serve(): void {
  buildSpec();

  run("redoc-cli", [
    "serve",
    specFile,
    "--port",
    "9090",
    "--title",
    "Devopness API Docs - Local",
    "-t",
    "docs/template.hbs",
  ]);
}

/**
 * Runs the Dredd suite against a live backend.
 *
 * Credentials in `.env` are required; unit tests run separately via `npm test`.
 */
function testApi(): void {
  buildSpec();

  buildDreddSpec();

  run("dredd");
}

/**
 * Maps each CLI stage to its implementation.
 *
 * The `json`, `site` and `size` stages remain available for debugging; npm
 * scripts expose only the entry points contributors need day to day.
 */
const stages: Record<Stage, () => void> = {
  build: () => {
    buildSpec();

    buildSite();

    checkSize();
  },
  dev: serve,
  spec: buildSpec,
  json: buildJson,
  dredd: buildDreddSpec,
  site: buildSite,
  size: checkSize,
  sync: syncSharedSpec,
  "test:api": testApi,
};

const requested = process.argv[2] as Stage | undefined;
if (!requested || !(requested in stages)) {
  console.error(`Usage: node scripts/pipeline.ts <${Object.keys(stages).join("|")}>`);
  process.exit(1);
}

stages[requested]();
