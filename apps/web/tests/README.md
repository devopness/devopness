# Tests

This folder holds test infrastructure that is shared across the repo.

## What goes here

- MSW handlers and response mocks
- `tests/custom-render.tsx`
- `tests/setupTests.ts`
- Other test-only helpers that do not belong next to product code

## What should stay out

- Normal unit tests for components and hooks
- Feature logic that belongs in `src/`

## MSW

MSW lets us mock network requests without stubbing `fetch` or SDK clients by hand.

### Add a new handler

1. Create a folder in `tests/msw/paths/` for the resource or endpoint.
2. Add `handlers.ts` with the request handlers.
3. Add `responseMocks.ts` with the mocked payloads.
4. Export the handlers from `tests/msw/paths/index.ts`.
5. Register them in `tests/msw/server.ts`.

## Custom render

Use `tests-utils/custom-render` instead of `@testing-library/react` when a test needs the app providers.

```ts
import { render } from 'tests-utils/custom-render'
```

## Where tests live

- Co-locate unit tests with the code they cover
- Use `tests/msw/` for shared request mocks
- Keep helper-only test files in this folder

## Running tests

```sh
bun run test
bun run test <path-to-file-or-folder>
```
