# AGENTS

Action-oriented guidance for AI agents and contributors working in `apps/web`. For repository-wide process, read [CONTRIBUTING.md](../../CONTRIBUTING.md).
For repository-wide rules (including how to write comments), see the root [AGENTS.md](../../AGENTS.md).

## Commands

Use **Bun** only (`bun` / `bunx`), not npm, yarn, or pnpm.

```bash
bun install
cp .env.example .env   # if missing
bun run dev            # http://localhost:9000
bun run build
bun run test
bun run lint:fix       # preferred auto-fix pass
bun run tan:generate-routes   # after adding/removing route files
```

Set `DEVOPNESS_URL_API` in `.env` (and `CLERK_PUBLISHABLE_KEY` when needed). Restart the dev server after `.env` changes.

## Stack

Vite (static export), React, TypeScript, TanStack Router, SWR, Clerk, Material UI + `@devopness/ui-react`, Styled Components, React Hook Form, Jest + Testing Library + MSW.

Server state is managed with SWR (`swr` in `package.json`); hooks live under `src/services/hooks/`. Do not add another server-state or data-fetching library alongside it. Do not call `@devopness/sdk-js` directly in route or UI components—use those SWR hooks instead.

## Layout

```
src/
├── routes/           # TanStack Router file routes
├── routing/          # Shared routing helpers
├── components/       # Shared UI
├── services/hooks/   # SWR hooks by resource type
├── hooks/
├── constants/
├── helpers/
└── utils/
```

More detail: [src/routing/README.md](src/routing/README.md), [src/routes/README.md](src/routes/README.md), [tests/README.md](tests/README.md).

## Routing essentials

- Routes live in `src/routes/`. Use **named exports** only (no default exports).
- Resource forms belong in `{resource}/-components/{Resource}Form/`, not under `add/-components/`.
- Parameterized routes must use `params: { parse: parseParams }` from `src/constants/params.ts`.
- Route entry components use `useParams({ from: '...' })` and pass props into forms; forms should not call `useParams()` internally.
- Internal navigation: TanStack `Link` or `src/components/NavigationLink` as appropriate; see [routing README](src/routing/README.md#choosing-a-link-component).
- Redirects: `import { Redirect } from 'src/utils/routerRedirect'`.
- Reference route tree: `src/routes/projects/$projectId/roles/`.

## Code conventions

- React components: function declarations; callbacks/utilities: arrow functions.
- `import type` for type-only imports; one array element or object property per line.
- Prefer `@devopness/ui-react` over legacy local copies of Button, Label, Tooltip, Pagination, etc.
- Forms: React Hook Form; multi-step flows use the shared `Steppers` pattern.
- Route-local `-components/` must not be imported from outside that route; move shared UI to `src/components/` first.
- Comment only non-obvious decisions (why, not what). Do not disable ESLint rules without maintainer approval.

## Testing

```typescript
import { render } from 'tests-utils/custom-render'

describe('MyComponent', () => {
  it('renders', () => {
    const { getByText } = render(<MyComponent />)
    expect(getByText('Title')).toBeInTheDocument()
  })
})
```

MSW: `tests/msw/paths/[resource]/handlers.ts` and response mocks.

## Git and pull requests

- Default branch: **`main`**.
- Commits and PR titles: [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, …).
- PR descriptions must follow [../../.github/PULL_REQUEST_TEMPLATE.md](../../.github/PULL_REQUEST_TEMPLATE.md) (validated in CI). Link GitHub issues with `Closes #123`, a full issue URL, or `N/A`.
- Run `bun run lint` and `bun run build` in `apps/web` before opening a PR when you touch app code or config.
