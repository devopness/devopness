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

- Version: 10 with React Vite framework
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
- **React 18** - Client components only (no server components yet)
- **TypeScript 5** - Strict mode enabled, type inference preferred
- **Bun** - Package manager and test runner (NEVER use npm/yarn/pnpm)
- **TanStack Router 1** - File-based routing with type safety (NEW - migration in progress)
- **Storybook 10** - Component development with React Vite framework
- **SWR 1** - Server state management (NO Redux/Zustand allowed)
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

### Routing - HYBRID SYSTEM (MIGRATION IN PROGRESS)

**CRITICAL: Understand which router to use for which paths.**

#### Current State

This codebase uses THREE routing systems simultaneously:

1. **TanStack Router (NEW - preferred)** - File-based routing at `src/app/(client-router)/_routes/`
2. **Legacy Reach Router** - Client routing for unmigrated pages in `src/pages/`
3. **Next.js App Router** - Limited use for specific profile routes only

**Migration Priority:** TanStack Router is the target for all resource CRUD routes. Use this for all new routes.

---

#### TanStack Router (PREFERRED - Use for All New Routes)

**Location:** `src/app/(client-router)/_routes/`

**Benefits:**

- Type-safe parameter access and navigation
- File-based routing with automatic route generation
- Better developer experience and maintainability
- Consistent patterns across all resource routes

**File-Based Routing Convention:**

```
src/app/(client-router)/_routes/projects/$projectId/
├── roles/                          # Resource folder
│   ├── index.tsx                   # List route: /projects/:projectId/roles
│   ├── add/
│   │   ├── index.tsx              # Add route entry point
│   │   └── -components/Form/       # Form components (exports RoleForm)
│   │       ├── index.tsx
│   │       ├── DetailsStep.tsx     # Multi-step form steps
│   │       └── PermissionsStep.tsx
│   └── $roleId/
│       ├── index.tsx              # Details route: /projects/:projectId/roles/:roleId
│       ├── -components/
│       │   └── Details.tsx        # Details component (exports RoleDetails)
│       └── edit/
│           ├── index.tsx          # Edit route entry point
│           └── -components/
│               └── Form.tsx       # Re-exports RoleForm from add route
```

**Naming Conventions (MANDATORY):**

| Route Type  | Component Name           | File Location                           | Export                                 |
| ----------- | ------------------------ | --------------------------------------- | -------------------------------------- |
| **Add**     | `{Resource}Form`         | `add/-components/Form/index.tsx`        | Named: `export { RoleForm }`           |
| **Edit**    | Reuse `{Resource}Form`   | `edit/-components/Form.tsx` (re-export) | Named: `export { RoleForm }`           |
| **Details** | `{Resource}Details`      | `-components/Details.tsx`               | Named: `export { RoleDetails }`        |
| **Actions** | `{Resource}{Action}Form` | `{action}/-components/Form/index.tsx`   | Named: `export { ApiTokenRotateForm }` |

**Route Entry Point Pattern:**

**CRITICAL: ALL routes with parameters MUST use `parseParams` for validation.**

```typescript
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import LoadingForm from 'src/components/Forms/Loading'
import { RoleForm } from './-components/Form'

export const Route = createFileRoute('/projects/$projectId/roles/add/')({
  component: () => {
    const { isLoaded } = useAuth()
    if (!isLoaded) return <LoadingForm />
    return <RoleForm />
  },
  head: () => ({
    meta: [{ title: 'Add Role - Devopness' }],
  }),
  params: {
    parse: parseParams, // ✅ MANDATORY: Always include this for routes with params
  },
})
```

**Why `parseParams` is required:**

- ✅ Runtime validation of all route parameters (projectId, roleId, tokenId, etc.)
- ✅ Automatic type coercion (string "123" → number 123)
- ✅ Consistent 404 error handling for invalid params
- ✅ Type-safe parameter access in components
- ✅ Single source of truth for validation rules

**Supported parameter types:**

| Parameter Type  | Example Params                                     | Validation                         |
| --------------- | -------------------------------------------------- | ---------------------------------- |
| **Numeric IDs** | `projectId`, `environmentId`, `roleId`, `teamId`   | Positive integers only             |
| **UUIDs**       | `tokenId`, `personalAccessTokenId`, `invitationId` | Valid UUID v4 format               |
| **URL Slugs**   | `urlSlug`                                          | Alphanumeric + hyphens, min 1 char |

See `src/constants/params.ts` for all supported parameters and their validators.

**Component Pattern (Shared Form for Add + Edit):**

**CRITICAL: Shared forms should receive params as props from route entry points, NOT use useParams.**

```typescript
// Route entry points extract params and pass as props:

// add/index.tsx
import { parseParams } from 'src/constants/params'

export const Route = createFileRoute('/projects/$projectId/environments/add/')({
  component: () => {
    const { projectId } = useParams({
      from: '/projects/$projectId/environments/add/',
    })
    // projectId is already a number (validated by parseParams)
    return <EnvironmentForm projectId={projectId} mode="add" />
  },
  params: {
    parse: parseParams, // ✅ MANDATORY
  },
})

// $environmentId/edit/index.tsx
export const Route = createFileRoute('/projects/$projectId/environments/$environmentId/edit/')({
  component: () => {
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/edit/',
    })
    // Both params are already numbers (validated by parseParams)
    return (
      <EnvironmentForm
        projectId={projectId}
        environmentId={environmentId}
        mode="edit"
      />
    )
  },
  params: {
    parse: parseParams, // ✅ MANDATORY
  },
})

// Shared form component receives props:
interface EnvironmentFormProps {
  projectId: number  // ✅ Number type (no longer string)
  environmentId?: number  // ✅ Number type (no longer string)
  mode: 'add' | 'edit'
}

function EnvironmentForm({ projectId, environmentId, mode }: EnvironmentFormProps) {
  const navigate = useNavigate()

  // ✅ No int() conversions needed - params are already numbers!
  const isEditRoute = mode === 'edit'

  // Use typed navigation with params from props
  navigate({
    to: '/projects/$projectId/environments',
    params: { projectId }, // ✅ Type-safe
  })

  // ... form logic
}

export { EnvironmentForm }
```

**Why this pattern:**

- ✅ Route entry points have full route context with `useParams({ from: '...' })`
- ✅ Form receives typed props instead of optional params
- ✅ Enables type-safe navigation with `params` object
- ✅ Explicit props improve testability
- ✅ No need for `useParams({ strict: false })` workaround

**Parameter Access (Type-Safe):**

**CRITICAL: Parameters are automatically validated and typed when using `parseParams`.**

```typescript
// ✅ CORRECT - params are already typed correctly:
const { projectId, roleId } = useParams({
  from: '/projects/$projectId/roles/$roleId/',
})
// projectId and roleId are numbers (validated by parseParams)
// No int() conversion needed!

// ❌ WRONG - no type safety, no validation:
const params = useParams()
const projectId = int(params.projectId) // Don't do this anymore
```

**Benefits of parseParams:**

- Parameters are automatically coerced to correct types (string "123" → number 123)
- Invalid params trigger 404 (no crashes)
- No manual `int()` conversions needed
- Type-safe navigation

**Navigation Pattern:**

**CRITICAL: In route components, ALWAYS use typed routes with params. Only use string interpolation in exceptional cases.**

**Pattern 1: Typed Routes with params (REQUIRED in Route Components)**

Use in route components where you have `useParams({ from: '...' })`:

```typescript
// ✅ CORRECT - in route components:
const { projectId, environmentId } = useParams({
  from: '/projects/$projectId/environments/$environmentId/archive/',
})

navigate({
  to: '/projects/$projectId/environments',
  params: { projectId }, // ✅ Type-safe
})

navigate({
  to: '/projects/$projectId/environments/$environmentId',
  params: { projectId, environmentId }, // ✅ Type-safe
})
```

**When to use (ALWAYS in these cases):**

- ✅ Route components with `useParams({ from: '...' })`
- ✅ Form components called from routes (ApiTokenForm, RoleForm, etc.)
- ✅ Any component where params are guaranteed to exist
- ✅ Static routes: `navigate({ to: '/projects/add' })`

**Pattern 2: String Interpolation (ONLY for Exceptional Cases)**

Use ONLY when typed params are not available:

```typescript
// ✅ CORRECT - shared add/edit forms with strict: false:
const params = useParams({ strict: false })
const projectId = int(params.projectId) // Could be undefined
const roleId = int(params.roleId) // Could be undefined

navigate({ to: `/projects/${projectId}/roles/${roleId}` })
navigate({ to: `/projects/${projectId}/roles` })

// ✅ CORRECT - breadcrumbs (no route context):
generate: ({ projectId, resourceId, navigate }) => ({
  onClick: () => navigate({ to: `/projects/${projectId}/roles/${resourceId}` }),
})

// ✅ CORRECT - dynamic paths from variables:
navigate({ to: pathToRedirect })
```

**When to use (ONLY these exceptional cases):**

- ⚠️ Shared add/edit form components using `useParams({ strict: false })`
- ⚠️ Breadcrumb generators (no route context available)
- ⚠️ Computed/derived values (like `int(params.id)`)
- ⚠️ Dynamic paths from variables

**Why this distinction matters:**

```typescript
// ❌ WRONG - using string interpolation in route component:
function ApiTokenForm() {
  const { projectId } = useParams({
    from: '/projects/$projectId/api-tokens/add/',
  })

  // ❌ DON'T DO THIS:
  navigate({ to: `/projects/${projectId}/api-tokens` })

  // ✅ DO THIS INSTEAD:
  navigate({
    to: '/projects/$projectId/api-tokens',
    params: { projectId },
  })
}

// ❌ WRONG - using typed params with optional values:
const params = useParams({ strict: false })
navigate({
  to: '/projects/$projectId/roles',
  params: { projectId: params.projectId }, // Type error: string | undefined
})

// ✅ CORRECT - use string interpolation with optional params:
const params = useParams({ strict: false })
const projectId = int(params.projectId)
navigate({ to: `/projects/${projectId}/roles` })
```

**Redirect Pattern:**

```typescript
import { Redirect } from 'src/utils/router-redirect'  // NOT from @tanstack/react-router

if (shouldRedirect) {
  return (
    <Redirect
      to={`/projects/${projectId}/roles`}
      replace
    />
  )
}
```

**Query String Parsing:**

```typescript
import queryString from 'query-string'

// ✅ CORRECT - use window.location.search:
const searchParams = queryString.parse(window.location.search)

// ❌ WRONG - TanStack Router's location.search has different type:
const searchParams = queryString.parse(location.search)
```

**Route Generation Command:**

```bash
bun run tan:generate-routes
```

**When to run:**

- After creating new route files
- After deleting route files
- Generates `src/app/(client-router)/routeTree.gen.ts` (DO NOT edit manually)

**Reference Implementation:**

- Roles routes (follows all conventions): `src/app/(client-router)/_routes/projects/$projectId/roles/`

---

#### Breadcrumb Navigation Patterns (MANDATORY)

**CRITICAL: ALWAYS use absolute paths in breadcrumb navigation. NEVER use relative paths with joinPaths.**

**Why absolute paths?**

1. **Clarity**: Explicit destination paths are easier to understand and maintain
2. **Type Safety**: No complex relative path calculations that could break
3. **Debugging**: Clear intent when reading breadcrumb configuration
4. **Consistency**: Matches the navigation pattern used in route components

**Pattern: Use props from BreadcrumbGenerateProps**

The breadcrumb generator receives route parameters as props (defined in `BreadcrumbGenerateProps` in `src/hooks/breadcrumb/index.tsx`):

- `projectId: string` - Project ID from route
- `environmentId: string` - Environment ID from route
- `resourceId: string` - Generic resource ID (role ID, token ID, etc.)
- `resourceName: string` - Resource name (role name, token name, etc.)
- `projectToken?: SdkModels.ApiToken` - Full project token object (when available)
- `navigate: NavigateFn` - TanStack Router navigate function
- And other props as needed

**Always destructure these props - NEVER extract from pathname:**

```typescript
// ✅ CORRECT - use props directly:
generate: ({ staticData: data, navigate, projectId, resourceId }) => ({
  meta: {
    breadcrumbs: [
      ...data.sharedBreadcrumbs,
      {
        onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
      },
    ],
    subcrumbs: [
      {
        onClick: () =>
          navigate({ to: `/projects/${projectId}/roles/${resourceId}` }),
      },
    ],
  },
})

// ❌ WRONG - don't extract from pathname:
generate: ({ staticData: data, navigate }) => ({
  meta: {
    breadcrumbs: [
      ...data.sharedBreadcrumbs,
      {
        onClick: () => {
          const projectId = extractProjectId(data.pathname ?? location.pathname)
          navigate({ to: `/projects/${projectId}/roles` })
        },
      },
    ],
  },
})
```

**Complete Example (from roles.ts):**

```typescript
{
  regex: '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
  generate: ({
    staticData: data,
    resourceName: roleName,
    navigate,
    projectId,       // ✅ Use projectId prop
    resourceId: roleId  // ✅ Use resourceId prop, renamed to roleId for clarity
  }) => ({
    meta: {
      breadcrumbsStyle: data.breadcrumbsStyle,
      breadcrumbs: [
        ...data.sharedBreadcrumbs,
        {
          label: label.roles,
          badge: { icon: true, name: icon.name, backgroundColor: icon.bgColor },
          // ✅ Use projectId prop:
          onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
          list: [],
        },
      ],
      subcrumbs: [
        {
          label: roleName,
          list: data.isProjectOwner ? [
            {
              label: `All ${label.roles}`,
              onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
            },
            {
              label: `Add ${label.role}`,
              onClick: () => navigate({ to: `/projects/${projectId}/roles/add` }),
            },
          ] : [],
          // ✅ Use both projectId and roleId props:
          onClick: () => navigate({ to: `/projects/${projectId}/roles/${roleId}` }),
        },
        { label: 'Edit', list: [] },
      ],
    },
  }),
}
```

**Alternative: Use resource objects when available**

For some resources, the full object is available as a prop (e.g., `projectToken`):

```typescript
generate: ({ projectId, projectToken, navigate }) => ({
  // ✅ Use projectToken.id instead of resourceId:
  onClick: () => {
    if (!projectToken?.id) return
    navigate({ to: `/projects/${projectId}/api-tokens/${projectToken.id}` })
  },
})
```

**❌ WRONG - Relative paths with joinPaths (OLD PATTERN):**

```typescript
// DON'T DO THIS:
onClick: () =>
  navigate({
    to: joinPaths([
      (data.pathname ?? location.pathname) as '/projects/:projectId/roles/add',
      '../',
    ]) as any,
  })
```

**Decision Rule:**

- **Breadcrumb navigation**: ALWAYS use absolute paths with ID extraction
- **Route component navigation**: Use Pattern 1 or Pattern 2 from above based on context
- **Never use**: `joinPaths` with relative paths (`'../'`, `'../../'`) in breadcrumbs

**Files Following This Pattern:**

- `src/hooks/breadcrumb/roles.ts` ✅
- `src/hooks/breadcrumb/apiTokens.ts` ✅
- `src/hooks/breadcrumb/projects.ts` ✅
- `src/hooks/breadcrumb/environment.ts` ✅
- `src/hooks/breadcrumb/billing.ts` ✅

---

#### Legacy Reach Router (Being Migrated)

```typescript
import { useNavigate } from '@reach/router'

const navigate = useNavigate()
navigate('/projects/123/environments/456')
```

**Legacy paths (NOT YET MIGRATED):**

- Most resource CRUD pages: `/applications`, `/servers`, `/credentials`, etc.

---

#### Next.js App Router (Limited Use)

```typescript
import { useRouter } from 'next/navigation'

const router = useRouter()
router.push('/profile/billing')
```

**Only for these specific paths:**

- `/profile/billing`
- `/profile/personal-access-tokens`
- `/profile/teams/invitations`

---

#### Route Constants (Legacy Pattern)

**Location:** `constants/routes.ts`

**Use when working with legacy Reach Router:**

```typescript
import { ROUTES } from 'src/constants/routes'

navigate(ROUTES.projects.view(projectId))
```

**For TanStack Router:** Use string interpolation instead of route constants.

---

#### Common TanStack Router Gotchas

**Gotcha 1: Infinite Loading on Forms**

**Problem:** Form shows loading skeleton forever.

**Cause:** `useIsProjectOwner()` called without projectId parameter.

```typescript
// ❌ WRONG - causes infinite loading:
const { data: isProjectOwner } = useIsProjectOwner()

// ✅ CORRECT:
const { data: isProjectOwner } = useIsProjectOwner(projectId)
```

**Gotcha 2: Redirect Import Error**

**Problem:** "Redirect is not exported from @tanstack/react-router"

```typescript
// ❌ WRONG:
import { Redirect } from '@tanstack/react-router'
// ✅ CORRECT:
import { Redirect } from 'src/utils/router-redirect'
```

**Gotcha 3: joinPaths Type Error**

```typescript
// ❌ WRONG:
const path = joinPaths([
  location.pathname,
  '../',
])

// ✅ CORRECT - type cast required:
const path = joinPaths([
  location.pathname as `${string}/${string}`,
  '../',
])
```

**Gotcha 4: Missing parseParams in Route Definition**

**Problem:** Parameters are strings instead of numbers, manual `int()` conversions needed, or invalid params don't trigger 404.

**Cause:** Forgot to add `params: { parse: parseParams }` to route definition.

```typescript
// ✅ CORRECT - with validation:
import { parseParams } from 'src/constants/params'

// ❌ WRONG - no validation:
export const Route = createFileRoute('/projects/$projectId/roles/$roleId/')({
  component: () => {
    const { projectId, roleId } = useParams({
      from: '/projects/$projectId/roles/$roleId/',
    })
    // projectId and roleId are strings, need int() conversion
    const projectIdInt = int(projectId) // ❌ Manual conversion needed
    const roleIdInt = int(roleId) // ❌ Manual conversion needed
    // ...
  },
})

export const Route = createFileRoute('/projects/$projectId/roles/$roleId/')({
  component: () => {
    const { projectId, roleId } = useParams({
      from: '/projects/$projectId/roles/$roleId/',
    })
    // projectId and roleId are numbers (validated and coerced)
    // No int() conversion needed! ✅
  },
  params: {
    parse: parseParams, // ✅ MANDATORY for routes with params
  },
})
```

**Benefits of using parseParams:**

- ✅ Automatic type coercion (string "123" → number 123)
- ✅ Runtime validation (invalid params → 404)
- ✅ Type safety (params are correctly typed)
- ✅ No manual conversions needed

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

**IMPORTANT: Keep PR descriptions concise. Only include More Info section for complex changes.**

```markdown
# PR Title
```

type(scope): imperative description

```

## Description of changes

- [x] Brief description of each meaningful change
- [x] Include context about WHY this change was needed
- [x] Keep list focused on significant modifications only

## Issues resolved by this PR

- [x] [DVN-0000]

_Note: If no Linear issue provided, use "[DVN-0000]" as placeholder_

## Quality Assurance

- Once this change is deployed, success criteria is: <one line description of how to verify the fix works>
- Is this change tested in a remote non-production environment?
  - [ ] YES, I have tested this change in a remote non-production environment
    - URL of web app instance used for testing this change: <URL>
  - [ ] NO, it's not possible to test this change in a remote instance
    - Reason this PR cannot be tested remotely: <brief reason>

## More info

_Only include this section for complex changes. For simple changes (config, docs, small fixes), omit entirely._

### Problem

<Concise description of the problem being solved>

### Solution

<Brief explanation of the approach taken>

### Testing

_Optional: Include only if testing was complex or requires special documentation_

### Screenshots

_Only for UI changes: Include BEFORE and AFTER screenshots_
```

**CI Validation Requirements:**

The PR description MUST include:

1. **Quality Assurance section** with checklist structure shown above (CI validates this format)
2. **Issues resolved by this PR** with at least one issue in checkbox format (CI requires minimum one item)
3. Check either YES or NO for remote testing (mark with `[x]` and provide URL or reason)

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

- `fix(ui-react): resolve Label test failure with jsdom 28`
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

### TanStack Router Migration (In Progress)

**Current status:**

- Migrating resource CRUD routes from Reach Router (`src/pages/`) to TanStack Router (`src/app/(client-router)/_routes/`)
- Completed migrations: Roles, Teams (partial), Projects, Personal Access Tokens
- File-based routing with automatic route generation
- Type-safe parameters and navigation

**When migrating a resource route:**

1. **Follow standardized naming conventions** (see Routing section above)
2. **Create route files** in `src/app/(client-router)/_routes/projects/$projectId/{resource}/`
   - List route: `index.tsx`
   - Add route: `add/index.tsx` + `add/-components/Form/index.tsx` (exports `{Resource}Form`)
   - Details route: `$resourceId/index.tsx` + `$resourceId/-components/Details.tsx`
   - Edit route: `$resourceId/edit/index.tsx` + re-export Form from add route
3. **Generate route tree:** `bun run tan:generate-routes`
4. **Update imports:**
   - Replace `@reach/router` with `@tanstack/react-router`
   - Use `Redirect` from `src/utils/router-redirect` (NOT from TanStack Router)
   - Use `window.location.search` for query string parsing
5. **Key patterns to follow:**
   - Always pass `projectId` to `useIsProjectOwner(projectId)`
   - Use `useParams({ from: '/exact/route/path/' })` for type safety
   - Detect add vs edit mode with `location.pathname.includes('/edit')`
   - Share Form component between add and edit routes
6. **Test thoroughly:**
   - List, add, details, edit routes all work
   - Navigation flows (buttons, breadcrumbs, back/forward)
   - Permission guards and redirects
   - Form submission and error handling
7. **Clean up:**
   - Remove routes from legacy router config (`src/app/components/Router/index.js`)
   - Delete old page components from `src/pages/{Resource}/`

**Reference implementations:**

- **Roles routes** (follows all standards): `src/app/(client-router)/_routes/projects/$projectId/roles/`
- **Migration plan**: Full step-by-step guide in `/__obsidian-vaults/Devopness/product/agents plans/Plan web app TanStack migration.md`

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
