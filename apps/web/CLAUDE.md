# CLAUDE.md

This file provides mandatory guidance to Claude Code (claude.ai/code) when working with this repository. Follow all instructions exactly as written.

## Essential Commands

### Package Manager - MANDATORY

**CRITICAL: ALWAYS use `bun` or `bunx`. NEVER use npm/npx/yarn/pnpm.**

```bash
# CORRECT - Always use these:
bun install
bun add <package>
bunx @mui/codemod

# WRONG - Never use these:
npm install
npx @mui/codemod
yarn add <package>
pnpm install
```

### Docker Development Commands

Use Docker for consistent environments (recommended):

```bash
make build          # Build dev Docker image with dependencies
make dev            # Start dev environment with hot reload
make test           # Run tests in Docker container
make lint           # Run Prettier + ESLint + TypeScript checks
make format         # Auto-fix Prettier and ESLint issues
make shell          # Open interactive shell in dev container
```

### Local Development Commands

Without Docker (requires local Node.js/Bun setup):

```bash
bun install         # Install dependencies
bun run dev         # Start dev server on port 9000
bun run build       # Build for production (Next.js)
bun run start       # Serve production build
bun run test        # Run all tests
bun run test:watch  # Run tests in watch mode
bun run test <path> # Run specific test file/folder
```

### Code Quality Commands

```bash
bun run lint        # Run ESLint + Prettier check + TypeScript type checking
bun run lint:fix    # Auto-fix ESLint and Prettier issues
```

### Storybook Commands

```bash
bun run storybook                  # Start Storybook dev server on port 6006
bun run storybook-static-build     # Build static Storybook site
bun run storybook-static-serve     # Serve built Storybook at http://localhost:4000
```

**Storybook Facts:**

- Version: 10.2.6 with React Vite framework
- Stories location: `src/**/*.stories.{js,jsx,ts,tsx}`
- Configuration: `.storybook/` (TypeScript ESM modules)
- 28 component stories available
- Uses Vite for fast builds and HMR
- Custom Devopness theme with branded logo

## Environment Setup

**DO THIS FIRST when setting up the project:**

1. Copy `.env.example` to `.env`
2. Set `DEVOPNESS_URL_API` (e.g., `https://staging-api.devopness.com`)
3. Restart dev server after any `.env` changes (environment variables are NOT hot-reloaded)

## Architecture Overview

### Framework Stack

**Technology decisions (DO NOT deviate):**

- **Next.js 16** (App Router) - Migration from legacy `@reach/router` in progress
- **React 18.3.1** - Client components only (no server components yet)
- **TypeScript 5.9** - Strict mode enabled, type inference preferred
- **Bun** - Package manager and test runner (NEVER use npm/yarn/pnpm)
- **Storybook 10.2.6** - Component development with React Vite framework
- **SWR 1.3.0** - Server state management (NO Redux/Zustand allowed)
- **Clerk** - Authentication with automatic token refresh
- **Material-UI 7** + `@devopness/ui-react` - UI components library
- **Styled Components 6** - CSS-in-JS styling (SWC transform enabled)
- **React Hook Form 6** - Form state management (ALWAYS use for forms)
- **Jest + Testing Library + MSW** - Testing framework with API mocking

### Directory Structure

```
src/
├── app/                    # Next.js App Router (NEW - migration in progress)
│   ├── _components/        # App-level shared components
│   ├── [[...slug]]/        # Catch-all route for legacy routing
│   └── profile/            # Migrated profile pages
├── pages/                  # Legacy page components (being migrated)
│   ├── Applications/       # Applications CRUD pages
│   ├── Projects/           # Projects CRUD pages
│   ├── Servers/            # Servers CRUD pages
│   └── ... (20+ resource types)
├── components/             # Reusable UI components
├── services/               # API client and data fetching hooks
│   ├── devopness/          # SDK wrapper (DevopnessApiClient)
│   ├── hooks/              # SWR hooks organized by resource type (~77 files)
│   └── clerk/              # Authentication hooks
├── hooks/                  # Generic React hooks (breadcrumbs, resources, etc.)
├── context/                # React Context providers (breadcrumb, routes, UI utilities)
├── providers/              # Global providers (Auth, SWR config)
├── constants/              # Routes, resource types, action types
├── helpers/                # Utility functions (formatting, icons, theme)
├── utils/                  # Standalone utilities
└── styles/                 # Global styles and theme overrides
```

### Data Fetching - MANDATORY PATTERNS

**CRITICAL: ALWAYS use SWR hooks. NEVER call the SDK directly in components.**

#### Pattern 1: Single Resource Hooks

**When to use:** Fetching/mutating ONE specific resource by ID

**Location:** `services/hooks/[resource]/[resource].ts`

```typescript
// Example: Fetch single application
const { data, error, isLoading, create, update, remove } =
  useApplication(applicationId)
```

**Features:**

- Returns individual resource data
- Provides mutation methods: `create`, `update`, `remove`
- Automatic caching and revalidation
- Type-safe resource data

#### Pattern 2: Resource List Hooks

**When to use:** Fetching paginated lists of resources

**Location:** `services/hooks/[resource]/[resource]List.ts`

```typescript
// Example: Fetch list of applications
const { data, error, isLoading, pageCount } = useApplications({
  environmentId,
  page,
  perPage,
})
```

**Features:**

- Returns array of resources
- Pagination metadata included
- Type-safe resource arrays

#### Pattern 3: Generic Resource Abstraction

**When to use:** Building generic components that work across resource types

**Location:** `hooks/useResource.ts` and `hooks/useResourceList.ts`

```typescript
// Generic single resource accessor (works for 25+ resource types)
const { data, error, isLoading, isSubmitting, remove } = useResource({
  resourceTypePlural: 'applications',
  resourceId: appId,
  environmentId: envId,
})

// Generic list accessor (works for 30+ resource types)
const {
  applications: { data, pageCount, isLoading },
} = useResourceList({
  resourceType: 'applications',
  environmentId: envId,
  page: 1,
  perPage: 20,
})
```

**Decision tree:**

1. Know the specific resource type? → Use Pattern 1 or 2
2. Building generic component? → Use Pattern 3
3. Need to call API directly? → DON'T. Always use a hook.

#### Global SWR Configuration

**Automatic behaviors (DO NOT override):**

Location: `providers/swrConfig.provider.tsx` + `services/useGlobalConfiguration.ts`

- **Token refresh middleware:** Updates Clerk access token before EVERY request
- **Background refresh:** Runs every 55 seconds automatically
- **Smart retry logic:**
  - Skip retry on 404 (resource not found)
  - Attempt token refresh on 401 (max 2 attempts)
  - Retry other errors with exponential backoff
- **Event dispatching:** Custom events for 402/403/404/500 errors
- **Cache invalidation:** Full cache clear on logout

### Authentication Flow

**How authentication works (automatic, but understand the flow):**

1. User logs in via Clerk
2. `AuthProvider` wraps entire app with `ClerkProvider`
3. SWR middleware intercepts ALL API requests
4. Before EACH request: `devopnessApi.accessToken = await getToken()`
5. Background token refresh runs every 55 seconds
6. On 401 responses: Attempt token refresh (max 2 attempts)
7. Multiple 401s trigger logout + full cache clear

**What you need to do:** Use Clerk hooks (`useAuth`, `useUser`) when needed. Token refresh is automatic.

### Routing - HYBRID SYSTEM

**CRITICAL: Understand which router to use for which paths.**

#### Current State

This codebase uses TWO routing systems simultaneously:

1. **Legacy:** `@reach/router` for `/pages` directory
2. **New:** Next.js App Router for `/src/app` directory

#### Already Migrated Routes (use Next.js Router)

```typescript
import { useRouter } from 'next/navigation'

const router = useRouter()
router.push('/profile/billing')
```

**Migrated paths:**

- `/profile/billing`
- `/profile/personal-access-tokens`
- `/profile/teams/invitations`

#### Legacy Routes (use Reach Router)

```typescript
import { useNavigate } from '@reach/router'

const navigate = useNavigate()
navigate('/projects/123/environments/456')
```

**Legacy paths:**

- ALL resource CRUD pages: `/projects`, `/environments`, `/applications`, `/servers`, etc.

#### Route Constants

**Location:** `constants/routes.ts`

**ALWAYS use route constants instead of hardcoding paths:**

```typescript
import { ROUTES } from 'src/constants/routes'

// CORRECT:
navigate(ROUTES.projects.view(projectId))

// WRONG:
navigate(`/projects/${projectId}`)
```

**Features:**

- Centralized route definitions
- Type-safe parameters
- Nested resource paths (parent > resource > sub-resource)
- CRUD operation paths (add, edit, delete, link, unlink)

#### Catch-All Route

**Location:** `app/[[...slug]]/page.tsx`

This route delegates unmigrated paths to the legacy Reach Router system. DO NOT modify this unless explicitly migrating routes.

### Component Patterns - MANDATORY CONVENTIONS

#### Page Components

**Location:** `pages/*/[Mutate|index].tsx`

**Required patterns:**

- Multi-step forms MUST use `Steppers` component
- Form state MUST use React Hook Form
- Multi-step data passing MUST use form provider pattern
- Heavy components MUST use lazy loading: `const Component = lazy(() => import('./Component'))`

#### Component Organization

**Where to put components:**

- `/components` - Reusable UI components (Forms, Tables, Layout)
- `/app/_components` - Next.js App Router specific shared components
- `/pages` - Full page components with routing logic

#### Styling Rules

**MUST follow these patterns:**

- Use Styled Components with SWC transform
- Apply Material-UI theme from `/styles`
- Use Clerk CSS overrides with CSS variables (DO NOT inline styles for Clerk components)

### State Management - NO REDUX/ZUSTAND

**State layers (use appropriate layer):**

1. **SWR Cache** - ALL server state (API data) → Use SWR hooks
2. **React Context** - Global UI state (breadcrumbs, routes, utilities) → See `context/`
3. **React Hook Form** - Form state with validation → ALWAYS use for forms
4. **Component State** - Local UI state → Use `useState`
5. **localStorage** - Persisted state → Use `usePersistedLocalStorage()` hook

**Decision tree:**

- Server data? → SWR hooks
- Form data? → React Hook Form
- Global UI state? → React Context
- Local UI state? → useState
- Persistent state? → usePersistedLocalStorage()

### Testing - REQUIRED PATTERNS

#### Test Organization

**Location rules:**

- **Unit tests:** Co-locate with components → `Component.test.tsx` next to `Component.tsx`
- **Integration tests:** Mirror page structure → `tests/integration/` mirrors `src/pages`
- **MSW handlers:** Organize by API endpoint → `tests/msw/paths/[resource]/`

#### Test Setup

**Infrastructure (already configured):**

- Custom render function: `tests/custom-render.tsx` (wraps with providers)
- MSW for API mocking: `tests/setupTests.ts`
- Jest environment: `jest-fixed-jsdom`
- TypeScript support: `ts-jest`

#### Creating Unit Tests

**Template to follow:**

```typescript
import { render } from 'tests-utils/custom-render'

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<MyComponent />)
    expect(getByText('MyComponent')).toBeInTheDocument()
  })
})
```

**Rules:**

- ALWAYS import render from `tests-utils/custom-render` (NOT `@testing-library/react`)
- ALWAYS wrap components that need providers (Auth, SWR, Theme)
- ALWAYS test user interactions, not implementation details

#### Creating MSW Handlers

**Process (follow in order):**

1. Create folder: `tests/msw/paths/[resource]/`
2. Add `handlers.ts` with request handlers
3. Add `responseMocks.ts` with mock data
4. Export handlers in `tests/msw/paths/index.ts`
5. Register in `tests/msw/server.ts`

**Template:**

```typescript
// tests/msw/paths/applications/handlers.ts
import { http, HttpResponse } from 'msw'

import { applicationMock } from './responseMocks'

export const applicationHandlers = [
  http.get('/api/applications/:id', () => {
    return HttpResponse.json(applicationMock)
  }),
]
```

## Code Conventions - MANDATORY RULES

### ESLint Rules (DO NOT disable)

**Function style:**

- ALWAYS use arrow functions EXCEPT for named React components
- Named React components: function declarations
- Callbacks, utilities, helpers: arrow functions

**Exports:**

- NEVER use default exports (EXCEPT Next.js pages/layouts)
- ALWAYS use named exports

**Type imports:**

- ALWAYS use `import type { ... }` for type-only imports
- Keeps bundle size smaller

**Import order (enforce with ESLint):**

1. React imports first
2. External modules second (alphabetical)
3. Local imports last (alphabetical)

**Formatting:**

- Array elements: Each on its own line
- Object properties: Each on its own line (for objects with >1 property)
- Consistent trailing commas

**Restricted imports (DO NOT import these):**

- `src/components/Button` → Use `@devopness/ui-react` instead
- `src/components/Label` → Use `@devopness/ui-react` instead
- `src/components/Tooltip` → Use `@devopness/ui-react` instead
- `src/components/Pagination` → Use `@devopness/ui-react` instead
- `src/components/ErrorMessage` → Use `@devopness/ui-react` instead
- `src/components/Dropdown` → Use `@devopness/ui-react` instead
- `src/components/Skeleton` → Use `@devopness/ui-react` instead

### TypeScript Rules

**Strict mode enabled. Follow these patterns:**

- Prefer type inference (don't over-annotate)
- Use explicit types for public APIs (component props, hook return types)
- NEVER use `any` (use `unknown` if truly unknown)
- ALWAYS define interfaces for component props
- Use `type` for unions/intersections, `interface` for object shapes

### Form Rules

**CRITICAL: ALWAYS use React Hook Form for forms. NO exceptions.**

```typescript
// CORRECT:
import { useForm } from 'react-hook-form'

const { register, handleSubmit, formState: { errors } } = useForm()

// WRONG:
const [value, setValue] = useState('')
<input value={value} onChange={(e) => setValue(e.target.value)} />
```

### API Call Rules

**CRITICAL: NEVER call the SDK directly in components.**

```typescript
// CORRECT:
const { data, error, isLoading } = useApplication(applicationId)

// WRONG:
const [
  data,
  setData,
] = useState(null)
useEffect(() => {
  devopnessApi.applications.get(applicationId).then(setData)
}, [
  applicationId,
])
```

### Git Workflow - USER CONTROLS GIT

**CRITICAL: DO NOT perform git operations unless explicitly requested.**

#### Default Behavior (90% of the time)

**Your role:**

1. Make code changes
2. Verify changes work (lint, build, tests)
3. Report which files were changed
4. Let the user handle ALL git operations (add, commit, push)

**DO NOT:**

- Stage files with `git add`
- Create commits with `git commit`
- Push to remote with `git push`
- Create branches with `git checkout -b`
- Create PRs with `gh pr create`

#### When Git Operations ARE Requested

**Only perform git operations when user explicitly asks.**

**Branch naming convention:**

```bash
<type>/<descriptive-name>

# Examples:
feat/add-user-dashboard
fix/resolve-login-bug
docs/update-readme
refactor/extract-auth-logic
```

**Commit message convention (Conventional Commits):**

```bash
<type>: <description>

# Examples:
feat: add user dashboard component
fix: resolve login redirect bug
docs: update API documentation
refactor: extract authentication logic
```

**Common types:** `build`, `ci`, `chore`, `docs`, `feat`, `fix`, `perf`, `refactor`, `style`, `test`

**Branch rules:**

- Main branch: `main` (target for PRs)
- Development branch: `devel` (staging environment)
- Follow git-flow model

**Commit rules:**

- AVOID `--amend` (keep clean history)
- PRs are squashed on merge (PR title becomes final commit message)
- Make small, focused commits

## Creating Pull Requests - WRITE DESCRIPTION FILE

### CRITICAL: Do NOT Create PRs Directly

**DO THIS:** Write PR description to a markdown file in `_pull-requests/` directory

**DO NOT:** Use `gh pr create` or similar commands

```bash
# CORRECT:
# Create file: _pull-requests/fix-login-redirect-bug.md
# User will create PR manually

# WRONG:
gh pr create --title "Fix login bug" --body "..."
```

### PR Description File Location

**Path format:** `_pull-requests/<descriptive-name>.md`

**Examples:**

- `_pull-requests/fix-ui-react-label-test-jsdom-28.md`
- `_pull-requests/add-user-dashboard-component.md`
- `_pull-requests/refactor-auth-flow.md`

### PR Description Template - FOLLOW EXACTLY

```markdown
# PR Title
```

type(scope): imperative description

```

## Description of changes

- [x] Brief description of each meaningful change
- [x] Include context about WHY this change was needed
- [x] List all significant modifications

## Linear issues resolved by this PR

- [x] [DVN-0000]

_Note: If no issue provided, use "[x] [DVN-0000]" to satisfy CI checks_

## Quality Assurance

- Once the changes in this PR are merged and deployed, success criteria is: <one line description of how to verify the fix works>

## More info

### Problem

<Detailed description of the problem being solved>

### Root Cause

<For bug fixes: explain why the bug occurred>

### Solution

<Explain the approach taken and why it works>

### Testing

<Commands run, test results, manual testing steps>

### Files Changed

<List of modified files with brief description of changes>

### Screenshots

<For UI changes: BEFORE and AFTER screenshots>
```

### PR Title Guidelines - CONVENTIONAL COMMITS

**Format:** `type(scope): imperative description`

**Type (required):**

- `fix` - Bug fixes
- `feat` - New features
- `docs` - Documentation changes
- `refactor` - Code refactoring (no behavior change)
- `test` - Adding/fixing tests
- `ci` - CI/CD changes
- `chore` - Maintenance tasks
- `build` - Build system changes
- `perf` - Performance improvements
- `style` - Code style changes (formatting, not CSS)

**Scope (optional but recommended):**

- Package or area affected
- Examples: `ui-react`, `sdk-python`, `docs`, `auth`, `api`

**Description (required):**

- Use imperative mood ("add" not "adds" or "added")
- No period at end
- Keep under 72 characters
- Be specific and descriptive

**Examples:**

✅ **CORRECT:**

- `fix(ui-react): resolve Label test failure with jsdom 28.1.0`
- `docs: update CLAUDE.md with accurate build process`
- `feat(sdk-js): add retry logic for failed API requests`
- `refactor(auth): extract token refresh logic to hook`

❌ **WRONG:**

- `Fixed a bug` (passive voice, vague)
- `Adds feature.` (ends with period)
- `Update code` (too vague)
- `feat: new feature` (redundant)

**Rule of thumb:** The title should complete: "This change will..."

- Example: "This change will... fix broken links on user profile page"

### PR Description Checklist - ESSENTIAL ELEMENTS

**ALWAYS include:**

- Clear summary of what changed and why
- Test results with commands and output
- Success criteria (how to verify the fix works)
- Context about the problem being solved

**For bug fixes (REQUIRED):**

- Root cause explanation (why the bug occurred)
- Why the solution works
- How to reproduce the original issue (if applicable)

**For UI/visual changes (REQUIRED):**

- BEFORE screenshot
- AFTER screenshot
- Description of visual changes
- Browser testing notes (if relevant)

**For refactors (REQUIRED):**

- Why the refactor was needed
- Benefits of the new approach
- What was tested to ensure no regressions

**For new features (REQUIRED):**

- Use cases this feature enables
- How to use the new feature
- Edge cases handled

**For documentation (REQUIRED):**

- What was inaccurate or missing
- Why the new documentation is better
- What questions this answers

### Examples of Great PRs

**Study these for reference:**

- [docs: add help/documentation for servers #2213](https://github.com/devopness/devopness/pull/2213)
- [feat(design-system): add borderBottomColor prop to customize Card header #1515](https://github.com/devopness/devopness/pull/1515)
- [fix(design-system): runtime error rendering shieldLock icon #1556](https://github.com/devopness/devopness/pull/1556)
- [refactor(sdk-python): remove usage of subprocess in build script #1955](https://github.com/devopness/devopness/pull/1955)

## Special Hooks and Utilities

### SWR Hooks

**Location:** `src/services/hooks/README.md` (detailed documentation)

**Quick reference:**

- Each resource type has dedicated hooks for CRUD operations
- Generic abstractions available: `useResource()` and `useResourceList()`
- ALWAYS use these hooks instead of calling SDK directly

### Breadcrumbs

**Location:** `src/hooks/breadcrumb/README.md` (detailed documentation)

**How it works:**

- Dynamically generated based on current route
- Configuration-based system
- Automatically handles resource names

### Custom Hooks

**Common hooks you'll use:**

- `useResource()` - Generic single resource accessor (works for 25+ types)
- `useResourceList()` - Generic resource list accessor (works for 30+ types)
- `useHandleApiMutate()` - Wraps API mutations with loading/error/success handling
- `usePersistedLocalStorage()` - localStorage with React state synchronization

**When to use:**

- `useResource()` - Building generic components that work across resource types
- `useResourceList()` - Displaying lists of any resource type
- `useHandleApiMutate()` - Handling create/update/delete operations with UI feedback
- `usePersistedLocalStorage()` - Saving user preferences, UI state

## Migration Notes - ACTIVE MIGRATIONS

### Next.js App Router Migration (In Progress)

**Current status:**

- Legacy pages in `/pages` being gradually migrated to `/src/app`
- Use Next.js router (`useRouter` from `next/navigation`) for NEW pages
- Update `migratedPaths.ts` when migrating routes
- Catch-all route (`app/[[...slug]]`) handles legacy routing delegation

**When migrating a route:**

1. Create new page in `/src/app/[route]/page.tsx`
2. Move component logic from `/pages` to new location
3. Update imports to use Next.js router
4. Add path to `migratedPaths.ts`
5. Test thoroughly (both new route and legacy fallback)

### UI Component Migration (In Progress)

**Current status:**

- Migrating from custom components to `@devopness/ui-react`
- ESLint rules enforce usage of new components
- Restricted imports prevent old component usage

**Restricted components (use @devopness/ui-react instead):**

- Button
- Label
- Tooltip
- Pagination
- ErrorMessage
- Dropdown
- Skeleton

**When using components:**

```typescript
// CORRECT:
import { Button, Label } from '@devopness/ui-react'
// WRONG:
import Button from 'src/components/Button'
import { Label } from 'src/components/Label'
```
