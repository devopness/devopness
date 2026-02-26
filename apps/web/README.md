# Devopness Web

[![CI pipeline status](https://github.com/devopness/devopness-web-app/actions/workflows/lint-pr-title.yml/badge.svg)]([https://github.com/devopness/devopness/actions/workflows/sdk-javascript-ci.yml]%28https://github.com/devopness/devopness-web-app/actions/workflows/lint-pr-title.yml%29)

`Devopness` aims to drastically change the way software developers deploy applications and manage cloud infrastructure resources, in a secure and performant fashion.

By streamlining essential DevOps practices we're making first-class software deployment and server management tools accessible and affordable to every developer in the world.

This project is the `Devopness` frontend web application.

---

# Development & Testing - Docker (recommended)

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop/)
- [Docker Buildx](https://github.com/docker/buildx)
  - The `docker buildx` command is a Docker extension that provides advanced capabilities for building Docker images via BuildKit. It is a newer and more functional replacement for `docker build`.
  - [Docker Build Concepts](https://docs.docker.com/build/concepts/overview/)

- [make](https://www.gnu.org/software/make/)
  - `make` is pre-installed in most Linux systems.
  - In `macOS` it is included as part of the `Xcode` command line utils. It can be installed with the following command:

  ```bash
  xcode-select --install
  ```

## Setup local environment

Build the dev image with the same tools used in CI/CD:

```bash
# build the dev image. Once successful, an image will be available
# with dependencies already installed in `node_modules`.
# P.S.: if your host OS is different from the container OS,
# the `node_modules` in your host will be updated by `npm`
# to use container OS versions of all packages.
make build
```

### Setup environment variables

Make sure you have a valid `.env` file and adjust its variable values if needed.
If a `.env` file is not present, copy `.env.example`:

```bash
cp .env.example .env
```

## Run tests in local environment

```bash
# run tests, using the image built with `make build`
# if the image is not built, this command will build it
make test
```

## Run the application in dev mode

```bash
# start the application in dev mode with hot reload enabled
make dev
```

---

# Setup and run locally with Node.js (without Docker)

- In a terminal window, run `node -v` to check if you have the latest stable Node.js® version installed.
  - If not available, install Node.js®: [https://nodejs.org/en/download/package-manager](https://nodejs.org/en/download/package-manager)
  - Verify installation with `node -v`

- Install Bun: [https://bun.sh/docs/installation](https://bun.sh/docs/installation)
- Clone this repo;
- In the project root folder:
  - Run `bun install` to install dependencies;
  - Copy `.env.example` to `.env`;

- In the `.env` file, set the URL of the API server your app will use.

**Example:**

```env
VITE_DEVOPNESS_URL_API="https://staging-api.devopness.com"
```

> Note: The Vite development server process needs to be restarted after `.env` file changes (Vite automatically caches and loads environment variables at startup).

---

## Useful commands

### `bun run dev`

Start the project in development mode with Hot Module Replacement (HMR) enabled.
Open a browser at `http://localhost:9000`.

### `bun run build`

Build production assets for deployment. The output is generated in the `build/` directory.

### `bun run serve`

Serve the pre-built production assets locally. Useful for testing the production build before deployment.
Open a browser at `http://localhost:9000`.

> Note: You must run `bun run build` before running `bun run serve`.
>
> To change the default port for the dev server (`9000`), edit the `dev` script in `package.json` or run:
>
> ```bash
> bun run dev -- --port 9999
> ```

---

## Code style

We use [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/) for consistent code style.

It’s recommended to integrate them into your IDE for real-time feedback.

- If you are using an IDE which supports Prettier make sure to set prettier as your default formatter, on VS Code for example you can do it by clicking with the right button in a javascript file and selecting `Format Document With...` and then `Configure Default Formatter` selecting `Prettier - Code Formatter` to be your `default` code formatter.

- Docs: [ESLint Editor Integration](https://eslint.org/docs/user-guide/integrations#editors), [Prettier Editor Integration](https://prettier.io/docs/en/editors.html).

---

## How to work with SWR on the Devopness Web App

The application uses [SWR](https://swr.vercel.app/) for data fetching and state management.

A dedicated guide is available here:
👉 [SWR Hook](src/services/hooks/README.md)

---

## How to work with Breadcrumbs on the Devopness Web App

Breadcrumbs are dynamically generated based on the current route and predefined configuration.

A detailed guide is available here:
👉 [Breadcrumbs Hook](src/hooks/breadcrumb/README.md)

---

## How to work with Tests on the Devopness Web App

All tests for the Devopness Web App follow the project's predefined structure and conventions.
They ensure that features work as expected and help maintain code quality over time.

For detailed instructions on writing, running, and organizing tests, please refer to:
👉 [Tests Guide](./tests/README.md)

---

## How to use `navigation` on the Devopness Web App

We use [TanStack Router](https://tanstack.com/router) with file-based routing.

Routes live in `src/app/(client-router)/_routes/` and are generated with:

```bash
bun run tan:generate-routes
```

### Adding a new route

Create a route file following the file-based convention:

```
src/app/(client-router)/_routes/projects/$projectId/{resource}/
├── index.tsx           # List route
├── add/index.tsx       # Add route
├── -components/        # Shared components (form, details)
└── $resourceId/
    ├── index.tsx       # Details route
    └── edit/index.tsx  # Edit route
```

### Navigating with `navigate`

```tsx
import { useNavigate } from '@tanstack/react-router'

function Component() {
  const navigate = useNavigate()
  return <button onClick={() => navigate({ to: '/resources' })}>Go</button>
}
```

### Accessing route params

Use the `useParams` hook from `@tanstack/react-router`. It provides full type safety based on your route definitions.

```tsx
import { useParams } from '@tanstack/react-router'

function Component() {
  const { resourceType } = useParams({
    from: '/projects/$projectId/$resourceType/',
  })
  return <p>{resourceType}</p>
}
```

---

## Contributing

Contributions to this project are always welcome.
Before you start reporting issues or committing new features and bug fixes, please read - and make sure you agree to - the contents of the following docs:

- [Code of Conduct](docs/CODE_OF_CONDUCT.md)
- \[Coding Standards]\(TO BE DONE)
- [Branching model and Git Best Practices](docs/git.md)

Look for `#good-first-issue` or 🍋 tasks for beginner-friendly contributions.

---

✨ Have a nice coding! 😎

---
