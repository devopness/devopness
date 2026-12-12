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
// Budget for the generated single-file site. It was 2 MB until #577 raised it
// when the generated spec outgrew that cap; keep it explicit so a jump is reviewed.
const maxSpecSizeMb = 15;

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

function bin(name: string): string {
  const local = path.join(
    root,
    "node_modules",
    ".bin",
    process.platform === "win32" ? `${name}.cmd` : name,
  );
  return existsSync(local) ? local : name;
}

function run(command: string, args: string[] = []): void {
  const result = spawnSync(bin(command), args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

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

function buildJson(): void {
  const { load } = require("js-yaml");
  const document = load(readFileSync(path.join(root, specFile), "utf8"));
  writeFileSync(
    path.join(root, "docs/build/spec.json"),
    JSON.stringify(document, null, 2),
  );
}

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

function checkSize(): void {
  const sizeMb = statSync(path.join(root, "public/index.html")).size / (1024 * 1024);
  console.log(
    `index.html size: ${sizeMb.toFixed(1)}MB (max: ${maxSpecSizeMb}MB)`,
  );
  if (sizeMb > maxSpecSizeMb) process.exit(1);
}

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

function testApi(): void {
  buildSpec();
  buildDreddSpec();
  run("dredd");
}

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
