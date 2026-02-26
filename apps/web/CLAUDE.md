# CLAUDE.md

Mandatory guidance for Claude Code. Follow all instructions exactly.

## Commands

**Package manager: ALWAYS `bun`/`bunx`. NEVER npm/npx/yarn/pnpm.**

```bash
# Development
bun install              # Install dependencies
bun run dev              # Dev server (port 9000)
bun run build            # Production build
bun run test             # Run all tests
bun run test <path>      # Run specific test

# Code quality
bun run lint             # ESLint + Prettier + TypeScript
bun run lint:fix         # Auto-fix lint issues

# Routing
bun run tan:generate-routes  # Regenerate route tree (after creating/deleting route files)

# Docker alternative
make build / make dev / make test / make lint / make format
```

## Environment Setup

1. Copy `.env.example` to `.env`
2. Set `DEVOPNESS_URL_API` (e.g., `https://staging-api.devopness.com`)
3. Restart dev server after `.env` changes (NOT hot-reloaded)

## Tech Stack (DO NOT deviate)

- **Next.js 16** (App Router) — build tool, static export
- **React 18** — client components only
- **TypeScript 5** — strict mode
- **TanStack Router 1** — file-based routing (primary router)
- **SWR 1** — server state (NO Redux/Zustand)
- **Clerk** — authentication (automatic token refresh)
- **Material-UI 7** + `@devopness/ui-react` — UI components
- **Styled Components 6** — CSS-in-JS
- **React Hook Form 6** — form state (ALWAYS use for forms)
- **Jest + Testing Library + MSW** — testing

## Directory Structure

```
src/
├── app/(client-router)/_routes/  # TanStack Router routes (PRIMARY)
├── app/components/Router/        # Legacy Reach Router (being removed)
├── components/                   # Shared UI components
├── services/hooks/               # SWR hooks by resource type (~77 files)
├── hooks/                        # Generic React hooks
├── constants/                    # Routes, resource types, params
├── helpers/                      # Utility functions
└── utils/                        # Standalone utilities
```

## Data Fetching

**ALWAYS use SWR hooks. NEVER call the SDK directly in components.**

```typescript
// Single resource
const { data, error, isLoading, create, update, remove } =
  useApplication(applicationId)

// Resource list
const { data, pageCount } = useApplications({ environmentId, page, perPage })

// Generic (for components that work across resource types)
const { data } = useResource({
  resourceTypePlural: 'applications',
  resourceId,
  environmentId,
})
```

## Routing

### TanStack Router (Use for ALL routes)

**Location:** `src/app/(client-router)/_routes/`

**Route directory structure:**

```
{resource}/
├── -components/                # Shared components at resource level
│   ├── {Resource}Details/      # Named: export { DaemonDetails }
│   │   └── index.tsx
│   └── {Resource}Form/         # Named: export { DaemonForm }
│       └── index.tsx
├── index.tsx                   # List route
├── add/
│   └── index.tsx               # Add route (imports from ../-components/{Resource}Form)
└── $daemonId/
    ├── index.tsx               # Details route
    └── edit/
        └── index.tsx           # Edit route (imports from ../../-components/{Resource}Form)
```

**Naming conventions:**

| Route Type | Component Name           | Location                                                | Export                          |
| ---------- | ------------------------ | ------------------------------------------------------- | ------------------------------- |
| List       | N/A                      | `index.tsx`                                             | N/A                             |
| Details    | `{Resource}Details`      | `-components/{Resource}Details/index.tsx`               | `export { DaemonDetails }`      |
| Form       | `{Resource}Form`         | `-components/{Resource}Form/index.tsx`                  | `export { DaemonForm }`         |
| Action     | `{Resource}{Action}Form` | `{action}/-components/{Resource}{Action}Form/index.tsx` | `export { ApiTokenRotateForm }` |

**CRITICAL rules:**

- Forms go at resource level (`-components/{Resource}Form/`), NEVER under `add/-components/`
- ALWAYS use named exports (no `export default`)
- Route-specific components MUST NOT be imported from outside their route directory

### Route Entry Point Pattern

**ALL routes with parameters MUST use `parseParams`.**

```typescript
import { createFileRoute, useParams } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import LoadingForm from 'src/components/Forms/Loading'
import { DaemonForm } from '../-components/DaemonForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/daemons/add/',
    })
    if (!isLoaded) return <LoadingForm />
    return <DaemonForm projectId={projectId} environmentId={environmentId} mode="add" />
  },
  head: () => ({ meta: [{ title: 'Add Daemon - Devopness' }] }),
  params: { parse: parseParams },
})
```

**`parseParams` benefits:** automatic type coercion (string "123" -> number 123), runtime validation (invalid -> 404), type-safe params. See `src/constants/params.ts` for all validators.

**Shared form pattern:** Route entry points extract params with `useParams({ from: '...' })` and pass as props. Forms receive typed props, NEVER call `useParams()` internally.

### Navigation

**In route components — use typed routes with params:**

```typescript
navigate({ to: '/projects/$projectId/environments', params: { projectId } })
```

**In breadcrumbs / shared components — use string interpolation:**

```typescript
navigate({ to: `/projects/${projectId}/roles/${roleId}` })
```

**Redirects:** `import { Redirect } from 'src/utils/router-redirect'` (NOT from `@tanstack/react-router`)

**Query strings:** Use `window.location.search` (NOT `location.search` from TanStack Router)

### Breadcrumbs

Use absolute paths with props from `BreadcrumbGenerateProps`. NEVER use relative paths with `joinPaths`.

```typescript
generate: ({ navigate, projectId, resourceId }) => ({
  meta: {
    breadcrumbs: [
      {
        onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
      },
    ],
  },
})
```

### Gotchas

1. **Infinite loading on forms:** Pass `projectId` to `useIsProjectOwner(projectId)`
2. **Redirect import:** Use `src/utils/router-redirect`, NOT `@tanstack/react-router`
3. **useUserPermissions:** ALWAYS pass `{ environmentId }` in TanStack Router components
4. **Missing parseParams:** Routes without `params: { parse: parseParams }` get string params instead of numbers
5. **Hash-based tabs:** Use `window.location.hash`, NOT `location.hash` from `useLocation()` — TanStack Router silently swallows hash mutations

### Legacy Reach Router (Being Removed)

Only 1 route remains: `/profile/source-providers/add`. Uses `@reach/router` `useParams`/`useNavigate`. The `__root.tsx` falls back to the legacy Router when no TanStack route matches.

**17 files still import `@reach/router`** — to be cleaned up in Phase 6 of migration. See migration plan at `/__obsidian-vaults/Devopness/product/agents plans/Plan web app TanStack migration.md`.

**Reference implementation:** `src/app/(client-router)/_routes/projects/$projectId/roles/`

## Code Conventions

### ESLint (DO NOT disable)

- Arrow functions for callbacks/utilities; function declarations for React components
- NEVER default exports (except Next.js pages/layouts)
- `import type { ... }` for type-only imports
- Each array element / object property on its own line

### Restricted Imports

Use `@devopness/ui-react` instead of: `src/components/Button`, `Label`, `Tooltip`, `Pagination`, `ErrorMessage`, `Dropdown`, `Skeleton`

### TypeScript

- Strict mode, prefer inference, NEVER use `any`
- `interface` for object shapes, `type` for unions/intersections

### Forms

ALWAYS React Hook Form. Multi-step forms use `Steppers` component with form provider pattern.

### API Calls

ALWAYS SWR hooks. NEVER call SDK directly in components.

### State Management (NO Redux/Zustand)

1. Server data -> SWR hooks
2. Form data -> React Hook Form
3. Global UI -> React Context
4. Local UI -> useState
5. Persistent -> usePersistedLocalStorage()

### Route Component Isolation

Route-specific components (`_routes/.../-components/`) MUST NOT be imported from outside. If sharing is needed, move to `src/components/` first.

## Testing

```typescript
import { render } from 'tests-utils/custom-render'  // NOT @testing-library/react

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<MyComponent />)
    expect(getByText('MyComponent')).toBeInTheDocument()
  })
})
```

MSW handlers: `tests/msw/paths/[resource]/handlers.ts` + `responseMocks.ts`

## Git Workflow

**DO NOT perform git operations unless explicitly requested.**

Default: make changes, verify (lint/build/test), report changed files, let user handle git.

When requested:

- Branch naming: `<type>/<descriptive-name>` (e.g., `feat/add-dashboard`, `fix/login-bug`)
- Commits: Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, etc.)
- Main branch: `main`, staging: `devel`
- Avoid `--amend`, PRs squash on merge

## Pull Requests

**CRITICAL: Follow the PR template at `.github/PULL_REQUEST_TEMPLATE.md` exactly. CI validates section headings and checklist structure.**

The exact section headings required are:

1. `## Description of change` — checklist of what changed and what's pending
2. `## Issues resolved by this PR` — checklist with `- [x] [DVN-<number>]` (use `DVN-0000` if no ticket)
3. `## Quality Assurance` — success criteria + YES/NO remote testing checklist (check exactly one)
4. `## More info` — optional additional context

**Description of change — use checklists for progress tracking:**

Always use checkbox items in `## Description of change`. Mark completed items `[x]` and pending items `[ ]`. This makes draft PRs scannable — reviewers can see at a glance what's done vs in progress.

```markdown
## Description of change

- [x] Migrated `/signup` route to TanStack Router
- [x] Fixed naming conventions on `signin` and `actions` routes
- [ ] Update breadcrumbs for new routes
- [ ] Remove legacy router fallback
```

When updating an existing PR (e.g., after addressing review feedback or completing pending work), edit the PR body to check off newly completed items and add any new items discovered during implementation.

**PR title format:** `type(scope): imperative description` (e.g., `fix(auth): resolve login redirect bug`)

Types: `fix`, `feat`, `docs`, `refactor`, `test`, `ci`, `chore`, `build`, `perf`, `style`
