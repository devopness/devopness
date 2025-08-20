# Tests Directory

This folder contains all configurations and utilities for:

- **MSW (Mock Service Worker)**
- **Custom Render** setup
- **Integration Tests**

It also includes this `README` with guidance on:

- [What belongs (and doesn’t) in this folder](#what-to-add-and-not-to-add)
- [How to create a new MSW handler](#creating-a-new-handler)
- [How to create new tests](#how-to-create-new-tests)

---

## What to add and not to add

✅ **Add**

- [MSW Handlers](#2-create-a-new-handler-file)
- [MSW Response Data Mocks](#4-create-a-new-response-data-mock-file)
- [Integration Tests](#2-integration-tests)
- [Custom Render Configs](#custom-render)

❌ **Do not add**

- Unit tests (should live next to the component in `src/components`)

---

## MSW

[MSW](https://mswjs.io/) is a tooling to help with mocking of API's, it intercepts network requests and returns mocked responses.
This avoids mocking libraries like `axios` or `fetch`, and still allows adding business logic for responses.

### Creating a new handler

1. **Create a folder** in `/msw/paths` matching the request path.
   - Example: `https://api.devopness.com/users` → `/msw/paths/users/`

2. **Add a `handlers.ts` file** inside this folder with the request handlers.
   Example:

   ```ts
   import { makeUrl } from 'src/helpers/makeUrl'

   export const getUserById = rest.get(
     `${process.env.DEVOPNESS_URL_API}/users/:userId`,
     (req, res, ctx) => {
       switch (req.params.userId) {
         case '1':
           return res(ctx.status(200), ctx.json(userResponseMock))
         case '2':
           return res(ctx.status(200), ctx.json({ ...userResponseMock, id: 2 }))
         default:
           return res(ctx.status(404), ctx.json({}))
       }
     }
   )
   ```

3. **Add a `responseMocks.ts` file** for mocked data:

   ```ts
   export const userResponseMock = { id: 1, name: 'John Doe' }
   ```

4. **Export handlers** in `/msw/paths/index.ts`:

   ```ts
   export * as usersHandlers from './users/handlers'
   ```

5. **Register handlers** in `/msw/server.ts`:

   ```ts
   import { usersHandlers } from './paths'

   const handlers = [
     ...Object.values(usersHandlers),
   ]
   ```

---

## Custom Render

[Custom Render](https://testing-library.com/docs/react-testing-library/setup/) extends the default `render()` from `@testing-library/react`.
It automatically wraps components with required providers (e.g. Context API, styled-components), removing the need for mocks.

Use it instead of the plain `render()` in all tests.

---

## How to create new tests

### 1. Unit Tests

- Co-located with components (`<component-name>.test.tsx next to <component>.tsx`)
- Always use `tests-utils/custom-render`

Example:

```ts
import { render } from 'tests-utils/custom-render'

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<MyComponent />)
    expect(getByText('MyComponent')).toBeInTheDocument()
  })
})
```

**File structure:**

```
src/components/MyComponent/MyComponent.tsx
src/components/MyComponent/MyComponent.test.tsx
```

---

### 2. Integration Tests

- Placed in `tests/integration/`, mirroring `src/pages` structure
- Use `tests-utils/custom-render`

Example:

```ts
import { render, waitFor } from 'tests-utils/custom-render'

describe('MyPage', () => {
  it('renders page content', async () => {
    const { getByText } = render(<MyPage />)
    await waitFor(() => expect(getByText('MyPage')).toBeInTheDocument())
  })
})
```

**File structure:**

```
src/pages/Applications/SSL/Details/index.tsx
tests/integration/Applications/SSL/Details/index.test.tsx
```

---

## Running tests

- Run all tests:

  ```sh
  bun run test
  ```

- Run tests in a specific path:

  ```sh
  bun run test <path-to-file-or-folder>
  ```
