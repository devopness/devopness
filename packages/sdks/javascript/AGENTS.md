# AGENTS

Instructions for AI agents working in the JavaScript SDK package.

## Workflow

Run the package scripts from `packages/sdks/javascript` so the package-local ESLint and generator config is used:

- `make build-image`
- `make npm-ci`
- `make build-sdk-js`
- `make test`
- `make lint`
- `make npm ARGS=run lint:fix`

`make test` runs `vp test` followed by `tsc -p tsconfig.tests.json --noEmit`. The compile-time assertions live in `tests/typecheck/`; they need a separate config because the build config excludes `tests/` and emits `src/` into `dist`. Keep those assertions when changing generated enum or model typing so CI still checks that exact strings are accepted and arbitrary strings are rejected.

## Changesets

Follow the repo-wide rules in [`AGENTS.md`](../../../AGENTS.md), the bump matrix in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md), and the writing checklist in [`.changeset/README.md`](../../../.changeset/README.md). Generated model updates that change public types still need a changeset.

## Generated files

- Prefer editing source inputs and let generation drive changes to `src/api/generated`.
- For generated-file updates, run `npm run build-api-models`.
- Do not hand-edit generated outputs unless a change is explicitly requested and justified.
- `SDK_CALLS.txt` is generated at the end of `npm run build-api-models` by `node scripts/generate-sdk-calls.mjs`. It is a plain-text map of every call path exposed by `DevopnessApiClient` (including nested services) and its generated argument order, following the `llms.txt` principle so LLMs and coding agents can understand the public SDK from the repository. It is a repo artifact and is not published to npm.
  - Format: `operationId;METHOD;path;call;args[name:in:required:type, ...]`. Semicolon separates columns so union types containing `|` stay intact; `args` follows the generated TypeScript method signature order (path, query, body; headers excluded).
  - The generator parses `src/api/generated/apis/*.ts`, `src/services/*.ts`, `src/DevopnessApiClient.ts`, and `../common/spec.json`; it fails if any spec operation has no generated method.
  - Do not hand-edit `SDK_CALLS.txt`; regenerate with `npm run build-api-models`. Contract tests live in `tests/generate-sdk-calls.spec.ts`, and CI checks that generated output matches committed files.

## Additional notes

- For non-docker local workflows, prefer package-level scripts and CI examples in CI workflows.
- Follow the root [AGENTS.md](../../../AGENTS.md) for repository-wide git workflow and PR guidance.
- Do not use installer or build workarounds such as `--legacy-peer-deps` or `--force` or similar shortcuts for dependency conflicts. Fix the package constraints, lockfiles, or build inputs instead.
