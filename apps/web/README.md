# Devopness Web

Frontend web app for Devopness.

This repo uses:

- Bun for package management and scripts
- Vite+ for linting and formatting
- TanStack Router for file-based routing
- SWR for server state

The app is built as static HTML and runs in the browser. It is served without a server-side route layer.

## Quick Start

```bash
bun install
cp .env.example .env
```

Set `CLERK_PUBLISHABLE_KEY` in `.env` if you want the app to load in the browser, then run:

```bash
bun run dev
```

The app runs on `http://localhost:9000`.

## Common Commands

- `bun run dev`
  Start the app in development mode. Requires `.env` with `DEVOPNESS_URL_API` set.
- `bun run build`
  Generate routes, type-check the app, and build production assets.
- `bun run lint`
  Run the Vite+ style and rule checks.
- `bun run lint:fix`
  Preferred when you want Vite+ to fix what it can automatically.
- `vp check`
  Run format, lint, and type-check in one pass.
- `bun run test`
  Run the Jest suite. Requires `.env` because the test environment reads app variables at startup.
- `bun run tan:generate-routes`
  Regenerate the TanStack Router route tree.

## Working In The Repo

- Routes live in [`/src/app/(client-router)/_routes/`](</src/app/(client-router)/_routes/>)
- Route conventions are documented in [`AGENTS.md`](AGENTS.md)
- Data fetching uses SWR hooks from [`/src/services/hooks/`](/src/services/hooks/)
- Breadcrumb logic lives in [`/src/hooks/breadcrumb/`](/src/hooks/breadcrumb/)
- Tests follow the guidance in [`tests/README.md`](tests/README.md)

## Contributing

Contributions to this project are always welcome.

Before you start reporting issues or committing new features and bug fixes, please read, and make sure you agree to, the following docs:

- [Code of Conduct](docs/CODE_OF_CONDUCT.md)
- We use trunk-based development with [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)

Look for `#good-first-issue`, 🍋 tasks, or other low-hanging fruit if you want something small to start with.
