# Devopness Web

The [Devopness](https://www.devopness.com/) web application ([app.devopness.com](https://app.devopness.com/)).

Static React app built with Vite and TanStack Router. Server state uses SWR against the Devopness API.

## Prerequisites

- [Bun](https://bun.sh/) (package manager and scripts)

## Install

```bash
bun install
cp .env.example .env
```

Set `DEVOPNESS_URL_API` and `CLERK_PUBLISHABLE_KEY` in `.env` as needed for your environment.

## Development

```bash
bun run dev
```

Runs at [http://localhost:9000](http://localhost:9000). Restart the dev server after changing `.env`.

## Test, lint, and build

```bash
bun run test
bun run lint
bun run build
```

`bun run lint:fix` applies auto-fixes where possible.

Route conventions and agent-oriented guidance live in [AGENTS.md](AGENTS.md). Tests are described in [tests/README.md](tests/README.md).

## Contributing

See the repository [CONTRIBUTING.md](../../CONTRIBUTING.md). All contributors follow the [Code of Conduct](../../CODE_OF_CONDUCT.md).
