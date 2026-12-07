# Routing Support

This folder holds shared code that supports the route files in `src/routes/`.

## What lives here

- Page wrappers and route guards
- Error and not-found screens used by routes
- Small routing helpers that do not belong to one route only

## How to work here

- Keep route-only UI inside `src/routes/`
- Move shared UI into `src/components/` when more than one area needs it
- Keep routing support code here when it is used by many routes

## Rules

- Do not add route files here
- Keep these helpers small and focused

## Choosing a link component

Use the link that matches both the destination and the component's layer:

| Use case                                                                      | Component                                                                            |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Navigate to an app route with typed route parameters, search, or hash options | `Link` from `@tanstack/react-router`                                                 |
| Navigate inside the app with the shared Devopness link styling                | `src/components/NavigationLink`                                                      |
| Link to an external URL from app code                                         | `NavigationLink` from `@devopness/ui-react`, or the app wrapper with `isExternalUrl` |

The UI package's `NavigationLink` renders a regular anchor by default. Use it
without `as` for external destinations; using it for an internal route causes
browser navigation instead of TanStack's client-side navigation. A reusable UI
package must not import TanStack Router directly: it cannot assume that every
consumer has a TanStack router, provider, or route tree. Its `as` prop lets an
application provide the appropriate router link without coupling the package
to that application's routing setup.

For app code, prefer TanStack's `Link` directly when route typing matters:

```tsx
import { Link } from '@tanstack/react-router'

;<Link
  to="/projects/$projectId/environments"
  params={{ projectId }}
>
  Environments
</Link>
```

Use the app wrapper when the destination is already represented as a URL string
and the shared Devopness styling is desired:

```tsx
import NavigationLink from 'src/components/NavigationLink'

;<NavigationLink to={`/projects/${projectId}/roles/${roleId}`}>
  Role
</NavigationLink>
```

Reusable UI components that need client-side navigation can receive the router
link from their consumer:

```tsx
import { Link } from '@tanstack/react-router'
import { NavigationLink } from '@devopness/ui-react'

;<NavigationLink
  as={Link}
  to="/projects"
>
  Projects
</NavigationLink>
```

`as={Link}` provides client-side navigation for a string destination, but the
UI package's `to` prop does not provide TanStack route-parameter typing. Use
TanStack's `Link` directly in app code when that type safety is needed.
