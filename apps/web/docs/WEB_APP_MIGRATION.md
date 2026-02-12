# Web App Migration Guide: Reach Router to TanStack Router

This document outlines the step-by-step process for migrating routes from the legacy **React.js (Parcel + Reach Router)** setup to **TanStack Router** within the Next.js environment.

## 🎯 Overview

The migration aims to move all client-side routing logic to TanStack Router, located under `src/app/(client-router)/_routes`. This ensures a robust, type-safe routing system while maintaining a 100% static export.

> [!NOTE]
> While we currently use Next.js as our build tool, this migration to TanStack Router is a prerequisite for a potential future switch to **Vite**, which is the recommended build tool for TanStack-based applications.

---

## 🚀 Migration Steps

Follow these steps for each route being migrated:

### 1. Identify Legacy Route and Components

Open `src/app/components/Router/index.js` to identify the components and the path used for the target route. Legacy components are located in `src/pages`.

### 2. Create Directory Structure

Create the corresponding directory structure within `src/app/(client-router)/_routes` following the project's directory-based routing convention.

- **Example**: If the path is `/projects/:projectId/settings`, create `src/app/(client-router)/_routes/projects/$projectId/settings/index.tsx`.

### 3. Define the Route Component

Configure the route and its associated metadata in the `index.tsx` file.

**Actionable Example:**

```tsx
import { createFileRoute } from '@tanstack/react-router'
import Container from 'src/components/Forms/Container'
import LoadingForm from 'src/components/Forms/Loading'
import { useProject } from 'src/services/hooks/project'
import int from 'src/utils/int'

import { ProjectSettings } from './-components/ProjectSettings'

const headMetadata = {
  meta: [
    {
      title: 'Project Settings - Devopness',
      name: 'description',
      content: 'Manage your project settings.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/settings/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { projectId } = Route.useParams()
  const { data: project, isLoading } = useProject(int(projectId))

  if (isLoading) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  return <ProjectSettings project={project} />
}
```

### 4. Organize Components and Files

Move legacy files from `src/pages` to the new route directory following these rules:

- **Private Components**: Move files to a `-components` directory within the migrated route folder if they are used _only_ by that route.
- **Shared Parent Components**: If files are shared only between a parent route and its children (e.g., shared between `/projects/:id` and `/projects/:id/settings`), move them to the parent's `-components` folder.
- **Global Shared Components**: If components are shared across unrelated routes, move them to `src/components` following **Atomic Design (ATOMIC)** principles.

### 5. Validate Build and Lint

Ensure technical correctness:

- Run linting: `bun run lint`.
- Verify the build: `bun run build`.
- Resolve any TypeScript or linting errors introduced by the move.

### 6. Validate Page Navigation

Test the navigation flow to and from the migrated page. Use the `Link` component from `@tanstack/react-router` for all internal links.

- **Legacy to New**: Links in Reach Router components should still work if the URL structure is preserved.
- **New to Legacy**: The `__root.tsx` handles fallback to Reach Router for non-migrated routes.

### 7. Validate Breadcrumbs

Breadcrumbs are managed globally in `PrivatePage.tsx` and generated via patterns in `src/hooks/breadcrumb`.

- If breadcrumbs don't appear correctly, check if the new route matches existing regex patterns in `src/hooks/breadcrumb/*.ts`.
- You might need to add a new `BreadcrumbGenerator` if the route structure is entirely new.

### 8. End-to-End Testing

Perform a final check of the migrated route:

- Test locally in development mode (`bun run dev`).
- Ensure `bun run tan:generate-routes` has updated the `routeTree.gen.ts`.
- Verify that features like authorization, data fetching, and deep linking work as expected.

---

## 💡 Technical Guidance

### Data Fetching & State

- **Prefer SWR**: Continue using legacy SWR hooks (`useProject`, `useEnvironment`, etc.) for data fetching to maintain consistency and cache sharing across both routers.
- **Avoid Loaders for now**: While TanStack Router supports loaders, keeping SWR allows shared state between migrated and non-migrated pages.

### Redirects and Deep Linking

- **Navigate Component**: Use `<Navigate to="/new-path" />` for declarative redirects.
- **Imperative Navigation**: Use `const navigate = useNavigate()` from TanStack Router for programmatic navigation.
- **Avoid window.location**: Only use `window.location.assign` or `window.location.reload` if absolutely necessary during the transition phase.

### Search Parameters

- Define search parameter validation in your route definition if the route relies on query strings (e.g., filters, pagination).

```tsx
export const Route = createFileRoute('/projects/')({
  validateSearch: (search: Record<string, unknown>) => ({
    page: Number(search?.page ?? 1),
    query: String(search?.query ?? ''),
  }),
})
```

---

## 🛠 Useful Commands

- `bun run tan:generate-routes`: Manually regenerate the TanStack Router route tree.
- `bun run dev`: Start development server with route watching.
- `bun run reset:next`: Fully clean build caches and regenerate routes.

## 📋 Refactoring Checklist

- [ ] Update imports to point to new component locations.
- [ ] Replace `@reach/router` hooks (`useParams`, `useLocation`, `useNavigate`) with `@tanstack/react-router` equivalents.
- [ ] Convert `propTypes` to TypeScript interfaces where possible.
- [ ] Ensure `Route.useParams()` is used for typed parameter access.
- [ ] Verify that `HeadContent` (provided by `__root.tsx`) correctly picks up your `headMetadata`.

## 📂 Directory Layout Example

```text
src/app/(client-router)/_routes/
└── projects/
    ├── $projectId/
    │   ├── -components/       # Components shared only within this project segment
    │   ├── index.tsx          # Project details route
    │   └── settings/
    │       ├── -components/   # Components private to the settings route
    │       └── index.tsx      # Project settings route
    └── index.tsx              # Projects list route
```

## ✅ Definition of Done

- [ ] Route folder and `index.tsx` created in `src/app/(client-router)/_routes`.
- [ ] Route removed or disabled in `src/app/components/Router/index.js`.
- [ ] Legacy files moved from `src/pages` to appropriate `-components` or `src/components`.
- [ ] Breadcrumbs are visible and correct.
- [ ] `bun run build` succeeds without errors.
- [ ] Navigation works in both development and "static export" production build.
