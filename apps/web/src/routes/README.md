# Routes

This folder holds the TanStack Router route files used by the app.
TODO: flatten this route tree in a separate PR if we move to a simpler layout later.

## What lives here

- Route files for app screens
- Route-specific components that stay close to the route that uses them
- The generated route tree in `-routeTree.gen.ts`

## How to work here

- Add, move, or remove route files here
- Run `bun run tan:generate-routes` after changing route files
- Prefer keeping shared UI in `src/components/` when more than one route needs it
- Keep shared routing helpers in `src/routing/`
- See [`src/routing/README.md`](../routing/README.md#choosing-a-link-component) for when to use TanStack `Link` versus the app or UI-library `NavigationLink`

## Rules

- Do not edit `-routeTree.gen.ts` by hand
- Keep route-specific components inside their route directory
- Use this folder for app routes only
