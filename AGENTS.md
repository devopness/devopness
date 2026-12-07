# AGENTS

This file is for fast, action-oriented instructions for AI agents.

## Core flow

1. Keep changes scoped and minimal
2. Run the smallest relevant check set for the modified paths
3. Avoid duplicating broad repo-wide process instructions that already belong to CONTRIBUTING
4. When working in a package directory, run lint and fix scripts from that package folder so the package-local config is used
5. Do not pause to ask for permission to install dependencies or run validation commands needed for the task.

## Shared constraints

- Never edit generated files by hand, including generated API specs such as `packages/sdks/common/spec.json` and `docs/openapi.json`, and generated SDK sources under `packages/sdks/javascript/src/api/generated` and `packages/sdks/python/src/devopness/generated`, because their generator overwrites manual changes; change the hand-maintained source the generator reads instead.
- Avoid workaround flags or bypasses such as `--legacy-peer-deps`, `--force`, or similar installer shortcuts unless the user explicitly asks for a temporary unblock and you explain the tradeoff.

## Comments and written artifacts

- Comment why (a tradeoff or constraint), not what the next line does.
- Write comments as plain sentences that state the purpose, such as "to prevent X" or "because Y".
- Comments, docs, commit messages, and PR text must make sense without the chat, review, or earlier version that produced them. Avoid "option A", "as discussed", "per review", "the old config", and similar references.
- Do not name teammates or other people in comments, commits, PR text, or other artifacts.

## Monorepo structure

- `README.md` contains the package and project map
- A folder's `AGENTS.md` holds only guidance specific to that folder; repo-wide rules belong in this file.

## Git Workflow

- When committing, use Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, etc.)
- Keep branch names short and descriptive, using `<type>/<descriptive-name>` when a branch name is needed
- Avoid `--amend` unless the user asks for it

## PR instructions

- Before creating PR, make sure branch has no merge conflicts with base branch
- PR titles should be written in active imperative form, not end with a period, and read naturally, using Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, etc.)
- **CRITICAL: All PRs MUST pass CI validation before submission**
  - Read `.github/PULL_REQUEST_TEMPLATE.md` to understand required sections
  - Read `.github/workflows/pr-lint.yml` to understand validation workflow
  - Read `.github/scripts/pr-validate-description.js` to understand validation rules
  - Required sections in PR description:
    - `## Description of changes` - checklist with `- [x]` items (cannot be placeholder text like `<add item here>`)
    - `## GitHub issues resolved by this PR` - must contain issue numbers (`#123`) or explicitly state `N/A`
    - `## Quality Assurance` - must contain success criteria (not just the placeholder template text)
    - `## More info` - optional additional context
  - Verify PR format matches template BEFORE creating/updating the PR
  - After creating/updating a PR, monitor CI checks and fix any validation failures immediately
- Keep PR mechanics and validation in:
  - `.github/PULL_REQUEST_TEMPLATE.md`
  - `.github/workflows/pr-lint.yml`
  - `.github/scripts/pr-validate-description.js`
- Use `CONTRIBUTING.md` for broader process and release expectations
- Summarize actual commands and outcomes in the PR QA checklist
