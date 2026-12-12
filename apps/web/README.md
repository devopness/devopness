# Devopness Web

The [Devopness](https://devopness.com/) web application ([app.devopness.com](https://app.devopness.com/)).

Static React app built with Vite and TanStack Router. Server state uses SWR against the Devopness API.

## Prerequisites

- [Bun](https://bun.sh/) (package manager and scripts)

## Install

```bash
bun install
cp .env.example .env
```

## Development

```bash
bun run dev
```

Open [http://localhost:9000](http://localhost:9000). The development API only allows requests from this origin, so sign-in fails on other ports or hosts such as `127.0.0.1`. If port 9000 is already in use, free it and run the server again.

Restart the dev server after changing `.env`.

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
