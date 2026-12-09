# AGENTS

Instructions for AI agents working in the Python SDK package.

## Workflow

Run the package commands from `packages/sdks/python` so the local Makefile and Python tooling are used:

- `make build-image`
- `make build-sdk-python`
- `make lint`
- `make format`
- `make test-unit`

## Changesets

Follow the repo-wide rules in [`AGENTS.md`](../../../AGENTS.md), the bump matrix in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md), and the writing checklist in [`.changeset/README.md`](../../../.changeset/README.md). The Changesets package ID is `@devopness/sdk-python`; the PyPI name is `devopness`. A version bump is synced to `pyproject.toml` by `.github/workflows/sync-package-versions.yml`.

## Generated files

- Generated code paths include `src/devopness/generated` and model files created by `make build-sdk-python`.
- Do not hand-edit generated files.
- Regenerate generated outputs when source specs or generation config changes.

## Additional notes

- Follow [`packages/sdks/common/AGENTS.md`](../common/AGENTS.md) for shared artifact rules.
- Follow the root [AGENTS.md](../../../AGENTS.md) for repository-wide git workflow and PR guidance.
