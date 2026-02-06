# Dynamic / Client-side routes (TanStack Router, file-based routing)

This folder uses the Next.js route group convention to organize dynamic routes that are handled on the client by TanStack Router.

Overview

- Purpose: hold route modules and UI components that are mounted and navigated by the client-side router (TanStack Router). These routes exist to enable dynamic, client-only navigation while keeping the entire webapp fully static.
- Routing strategy: the project uses Next.js for its build (the app is built with Next.js and configured as a fully static site: `output: "static"`). For standard, file-system based pages we rely on the Next.js App Router. For client-only dynamic routing (route trees with runtime behavior) we use TanStack Router inside this route-group.
- Build behavior: there is no separate build step for TanStack Router. Route files under this folder are used by the TanStack Router route generation step (`tsr generate`) which produces the client route tree. The actual production build is performed by Next.js (`next build`) and outputs a static site. In short: Next.js performs the build; TanStack Router only has automatic route generation (no independent build).

Developer notes and maintenance

- Adding routes: add route modules or components inside this folder following the project's TanStack Router conventions. If your change adds or renames route files, run the route generator to update the client route tree:
  - `bun run tan:generate-routes`
- Development: the dev script runs Next.js and the TanStack Router watcher so changes to routes are picked up automatically:
  - `bun run dev` (runs `next dev` and `tsr watch`)
- Production build: run the normal Next.js build. If you need to ensure the TanStack Router tree is up-to-date before building, run the generator first or use `reset:next` which regenerates routes and clears caches:
  - `bun run build` (Next.js static build)
  - `bun run reset:next` (runs `tsr generate` and clears build caches before building locally)

Guidance

- Keep components in this folder focused on client-side behavior and navigation; avoid server-only APIs or getServerSideProps patterns (the app is fully static).
- Prefer client-side data fetching (SWR, fetch on the client) for dynamic data used in TanStack Router routes.
- When diagnosing routing issues, verify if the route tree file has been (re)generated and the `tsr` CLI used by the project matches the repository conventions.

See also:

- Next.js route groups — https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
- Tanstack Router documentation — https://tanstack.com/router/latest
- Router Trees — https://tanstack.com/router/latest/docs/framework/react/routing/route-trees
