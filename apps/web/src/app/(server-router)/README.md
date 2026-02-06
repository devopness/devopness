# Static generated / App Router routes (Next.js)

This folder uses the Next.js route group convention to organize pages that are routed and rendered by the Next.js App Router.

Overview

- Purpose: contain pages, layouts and route handlers that are handled by Next.js' App Router. Because the project is configured as a fully static site (`output: "static"`), pages here are intended to be statically generated at build time.
- Routing strategy: standard, file-system based routing is implemented with Next.js App Router. Use this folder for routes that map naturally to Next.js pages and static rendering. For client-only dynamic routing and route trees we use TanStack Router placed under the `(client-router)` route group, so dynamic client navigation does not require server features.

Developer notes and maintenance

- Adding pages: create `page.tsx`, `layout.tsx`, or other App Router files inside this folder following Next.js conventions. Files in this folder participate in the Next.js static build and will be rendered to static HTML during `next build`.
- Production build: run the usual Next.js build command to produce the static output:
  - `bun run build` (runs `next build`)
- Route coordination: if your feature needs client-side dynamic routing, implement that in `(client-router)` using TanStack Router instead of trying to add runtime-only dynamic routes here (the goal is 100% static output).
- When preparing a clean local build that depends on the TanStack Router tree, use `reset:next` which regenerates the route tree file and clears build caches before building locally:
  - `bun run reset:next`

Guidance

- Prefer static-friendly data fetching (client-side fetches) because the site is built as static output.
- Keep API-like behavior in dedicated serverless endpoints if required (outside of this folder), but prefer client-side approaches for UX routing handled by TanStack Router.

See also:

- Next.js route groups — https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
