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
bun run lint:fix         # ESLint + Prettier + TypeScript, with auto-fixes

# Routing
bun run tan:generate-routes  # Regenerate route tree (after creating/deleting route files)
```

## Environment Setup

1. If `.env` is missing, copy `.env.example` to `.env` before running anything else
2. Set `DEVOPNESS_URL_API` (e.g., `https://staging-api.devopness.com`)
3. Restart dev server after `.env` changes (NOT hot-reloaded)

## Tech Stack (DO NOT deviate)

- **Vite** — build tool, static export
- **React 18** — client components only
- **TypeScript 7** — strict mode
- **TanStack Router 1** — file-based routing
- **SWR 1** — server state (NO Redux/Zustand)
- **Clerk** — authentication (automatic token refresh)
- **Material-UI 7** + `@devopness/ui-react` — UI components
- **Styled Components 6** — CSS-in-JS
- **React Hook Form 6** — form state (ALWAYS use for forms)
- **Jest + Testing Library + MSW** — testing

## Directory Structure

```
src/
├── routes/                       # TanStack Router routes
├── routing/                      # Shared routing helpers and wrappers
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

**Location:** `src/routes/`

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
import { FormLoading } from '@devopness/ui-react'
import { DaemonForm } from '../-components/DaemonForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/daemons/add/',
    })
    if (!isLoaded) return <FormLoading />
    return <DaemonForm projectId={projectId} environmentId={environmentId} mode="add" />
  },
  head: () => ({ meta: [{ title: 'Add Daemon - Devopness' }] }),
  params: { parse: parseParams },
})
```

**`parseParams` benefits:** automatic type coercion (string "123" -> number 123), runtime validation (invalid -> 404), type-safe params. See `src/constants/params.ts` for all validators.

**Shared form pattern:** Route entry points extract params with `useParams({ from: '...' })` and pass as props. Forms receive typed props, NEVER call `useParams()` internally.

### Navigation

**Link components:** Use TanStack Router's `Link` for internal navigation when route typing or router options are needed. Use `src/components/NavigationLink` for app-internal links that need shared Devopness styling. Use `NavigationLink` from `@devopness/ui-react` for external URLs; it renders a regular anchor by default. Reusable UI package components must stay router-agnostic and can accept `as={Link}` from the app when client-side navigation is needed. See [`src/routing/README.md`](src/routing/README.md#choosing-a-link-component).

**In route components — use typed routes with params:**

```typescript
navigate({ to: '/projects/$projectId/environments', params: { projectId } })
```

**In breadcrumbs / shared components — use string interpolation:**

```typescript
navigate({ to: `/projects/${projectId}/roles/${roleId}` })
```

**Redirects:** `import { Redirect } from 'src/utils/routerRedirect'` (NOT from `@tanstack/react-router`)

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
2. **Redirect import:** Use `src/utils/routerRedirect`, NOT `@tanstack/react-router`
3. **useUserPermissions:** ALWAYS pass `{ environmentId }` in TanStack Router components
4. **Missing parseParams:** Routes without `params: { parse: parseParams }` get string params instead of numbers
5. **Hash-based tabs:** Use `window.location.hash`, NOT `location.hash` from `useLocation()` — TanStack Router silently swallows hash mutations

**Reference implementation:** `src/routes/projects/$projectId/roles/`

## Code Conventions

### ESLint (DO NOT disable)

- Arrow functions for callbacks/utilities; function declarations for React components
- NEVER default exports
- `import type { ... }` for type-only imports
- Each array element / object property on its own line

### Comments

Comment only when the **decision** is not obvious: why this path exists, why this choice, and what tradeoff it accepts. Write in simple English.

- Say the real motive (if it is performance, say performance). Do not imply a different one.
- Keep comments that still explain why; improve wording instead of deleting them.
- Name the actual helper, limit, or path. Do not invent a hard-coded value the code does not use.
- Don't overstate. Say what you know, not more.

Do not restate the next line, use vague phrasing ("keep it fast", "save the request"), or make the comment more abstract than the code.

**Tests:** Skip a method JSDoc that only repeats the test name or describes setup. Put inner decisions inline. Name the helper you are avoiding and why it would change the payload or hide the bug.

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

Default: edit files, verify (lint/build/test), report changed files, let user handle git.

When requested:

- Branch naming: `<type>/<descriptive-name>` (e.g., `feat/add-dashboard`, `fix/login-bug`)
- Commits: Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, etc.)
- Main branch: `main`, staging: `devel`
- Avoid `--amend`, PRs squash on merge
- Do not rewrite shared branch history with `rebase`, `reset --hard`, `commit --amend`, or `push --force` unless the user explicitly asks for it and accepts the history rewrite

## Pull Requests

**CRITICAL: Follow the PR template at `../../.github/PULL_REQUEST_TEMPLATE.md` exactly. CI validates section headings and checklist structure.**

### PR Title

Format: `type(scope): imperative description`
Example: `fix(auth): resolve login redirect bug`
Types: `fix`, `feat`, `docs`, `refactor`, `test`, `ci`, `chore`, `build`, `perf`, `style`

### Required Sections (in order)

#### 1. `## Description of change`

Use checkbox lists to track progress. Mark completed items `[x]`, pending items `[ ]`. This makes draft PRs scannable — reviewers see what's done vs in progress at a glance.

✅ Good:

```markdown
## Description of change

### Problem to be fixed

<short description of main problem(s) solved by this PR>

- One problem per bullet

### Solution

Focus on functional/user impact, not code implementation (no "added comments", "refactored", etc.).

- [x] Migrated `/signup` route to TanStack Router
- [x] Fixed naming conventions on `signin` and `actions` routes
- [ ] Update breadcrumbs for new routes
- [ ] Remove router fallback
```

❌ Wrong:

```markdown
## Description of change

Migrated /signup route to TanStack Router and fixed naming conventions.
```

#### 2. `## Issues resolved by this PR`

Use DVN ticket numbers. Use `DVN-0000` if no ticket exists.

✅ Good:

```markdown
## Issues resolved by this PR

- [x] [DVN-1234]
- [x] [DVN-5678]
```

❌ Wrong:

```markdown
## Issues resolved by this PR

- Fixed 404 banner issue
```

#### 3. `## Quality Assurance`

**MUST include:**

1. Clear success criteria (what users see when deployed)
2. **Exactly one** testing option checked: `YES` or `NO`
3. If `YES`: include URL of non-production environment tested
4. If `NO`: include reason why remote testing is not possible

✅ Good:

```markdown
## Quality Assurance

- Once this change is deployed, success criteria is: <success criteria here>

- Is this change tested in a remote non-production environment?
  - [x] YES, I have tested this change in a remote non-production environment
    - URL of web app instance used for testing this change: https://staging.devopness.com
  - [ ] NO, it's not possible to test this change in a remote instance
    - Reason this PR cannot be tested remotely:
```

❌ Wrong:

```markdown
## Quality Assurance

- [x] YES
- [ ] NO
```

❌ Wrong:

```markdown
## Quality Assurance

- [x] YES
- [x] NO
```

#### 4. `## More info`

Optional. Use for links, images, videos, or additional context.

- DO NOT list related commits, it's useless as pull request UIs already show that

### Updating an Existing PR

When addressing feedback or completing pending work, edit the PR body to:

- Check off newly completed items in `## Description of change`
- Add any new items discovered during implementation
- Update success criteria in `## Quality Assurance` if needed
