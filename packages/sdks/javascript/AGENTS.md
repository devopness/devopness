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

## Additional notes

- For non-docker local workflows, prefer package-level scripts and CI examples in CI workflows.
- Follow the root [AGENTS.md](../../../AGENTS.md) for repository-wide git workflow and PR guidance.
- Do not use installer or build workarounds such as `--legacy-peer-deps` or `--force` or similar shortcuts for dependency conflicts. Fix the package constraints, lockfiles, or build inputs instead.
