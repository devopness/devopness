# SWR Hooks

This folder holds the hooks we use to read and change data from the Devopness SDK with SWR.

## Folder layout

```text
src/services/hooks/<resource-type-plural>/
├─ <resource-type-single>.ts
├─ <resource-type-single>.test.ts
├─ <resource-type-single>List.ts
├─ <resource-type-single>List.test.ts
└─ index.ts
```

Examples:

- `src/services/hooks/daemons/daemon.ts`
- `src/services/hooks/servers/serverList.ts`
- `src/services/hooks/applications/application.test.ts`

Use `resource type` for the general kind of thing, like `server`, `daemon`, or `application`.
Use `resource` for one specific item, like `server-01` or `daemon-123`.

## How to use them

- Import from the folder `index.ts`, for example:

```ts
import { useDaemon, useDaemons } from 'src/services/hooks/daemons'
```

- Keep fetchers small and close to the SDK method they call
- Return the usual SWR fields from the hook
- Put tests next to the hook

## Notes

- Use plural folder names for new resources
- Keep old top-level wrapper files only when something still imports them
