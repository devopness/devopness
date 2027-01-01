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
- `SDK_CALLS.txt` is generated during `make build-sdk-python` by `scripts/generate_sdk_calls.py` (imported and called at the end of `scripts/build.py`; it can also be run directly with `python3 scripts/generate_sdk_calls.py`). It is a plain-text map of every call path exposed by `DevopnessClient`/`DevopnessClientAsync` (including nested services) and its generated argument order, following the `llms.txt` principle so LLMs and coding agents can understand the public SDK from the repository. It is a repo artifact and is not published to PyPI.
  - Format: `operationId;METHOD;path;call;args[name:in:required:type, ...]`. Semicolon separates columns so union types containing `|` stay intact; `args` follows the generated Python method signature order (path, query, body; headers excluded).
  - The generator parses `src/devopness/generated/api/*.py`, `src/devopness/services/*.py`, `src/devopness/client.py`, and `../common/spec.json`. Spec operations whose generated API classes are not exposed by the hand-written services are omitted.
  - Do not hand-edit `SDK_CALLS.txt`; regenerate with `make build-sdk-python`. Contract tests live in `tests/unit/test_generate_sdk_calls.py`, and CI checks that generated output matches committed files.

## Additional notes

- Follow [`packages/sdks/common/AGENTS.md`](../common/AGENTS.md) for shared artifact rules.
- Follow the root [AGENTS.md](../../../AGENTS.md) for repository-wide git workflow and PR guidance.
