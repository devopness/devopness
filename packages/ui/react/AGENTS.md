# AGENTS

Instructions for AI agents working in `packages/ui/react`.

## Workflow

Run the package scripts from `packages/ui/react` so the local ESLint, Prettier, and TypeScript config is used:

- `npm run build`
- `npm run lint`
- `npm run lint:fix`
- `npm run test`
- `npm run storybook`
- `npm run build-storybook`
- `npm run format`

## Changesets

Changes to this package need a changeset when they affect published output. There is no CI check yet; include the file in the PR before requesting review.

- Create one with `npx @changesets/cli` from the repository root, using the package ID `@devopness/ui-react`.
- Use the bump matrix in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) and the writing checklist in [`.changeset/README.md`](../../../.changeset/README.md) instead of a package-local list.
- Skip only when the change cannot affect the published package, such as editing this AGENTS.md file.

## Generated files

- Prefer editing source files under `src/` and let the package build or Storybook pipeline produce generated output.
- Do not hand-edit build artifacts such as `dist/` or `storybook-static/`.

## Package notes

- Follow the root [AGENTS.md](../../../AGENTS.md) for repository-wide git workflow and PR guidance.
- Keep changes scoped to the package surface you are touching, especially shared components, icons, and test utilities.
