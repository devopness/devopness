# Server Router (Next.js App Router)

> **CRITICAL CONTEXT**
> This project is currently migrating from a legacy **React.js (Parcel + Reach Router)** setup to **TanStack Router**.
> Although we use Next.js as the build tool, we **DO NOT** use Next.js App Router for dynamic routing because our target is a **100% static export** (`output: "export"`), and Next.js does not support dynamic routes in this mode without a server.

## Purpose of this Directory

The `(server-router)` directory uses Next.js Route Groups and is reserved for **purely static routes** that can be generated at build time.
It serves as an entry point where Next.js handles the initial HTML generation, but deep linking and dynamic routing are handed off to the client-side router.

## What NOT to Do

1.  **NO Dynamic Routes**: Do NOT add dynamic segments (e.g., `[slug]/page.tsx`) here. They will cause the static build to fail or fallback to client-side only (which defeats the purpose).
2.  **NO App Logic**: Do NOT implement core feature logic here. This folder is strictly for the "shell" or specific static pages.

## What TO Do

1.  **Use TanStack Router**: All actual application routes, especially those with parameters (e.g., `/projects/:projectId`), MUST be implemented in **TanStack Router**.
    - See: `src/app/(client-router)` or `src/routes` (depending on current structure).
2.  **Static Pages Only**: Use this folder ONLY for pages that are 100% static and known at build time (e.g., `/404`, `/500`, specific marketing pages).
3.  **Build Verification**: If you add a file here, ensure `bun run build` succeeds. If it requires a server at runtime, it belongs in the client router or a separate backend service.

## Migration Status

- **Old**: React.js + Parcel + Reach Router
- **Intermediate**: Next.js App Router (Attempted, but abandoned due to static export limitations)
- **Current**: **Next.js (Build Tool)** + **TanStack Router (Client Routing)** + **Static Export**
- **Future**: Evaluate replacing **Next.js** with a leaner build tool like **Vite**. TanStack Router is highly optimized for Vite-based setups, which aligns with our 100% static export strategy.

## See also:

- Vite documentation — https://vite.dev/guide
