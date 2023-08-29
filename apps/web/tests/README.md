## About the `tests` directory

On this directory has all configurations for `MSW`, `Custom Render` and all `Integration Tests`. Also this `README` has all information about [What to add and not to add to this folder?](#what-to-add-and-not-to-add-to-this-folder), [How to create a new handler to MSW](#how-to-create-a-new-handler-to-msw) and [how to create a new test in project](#how-to-create-a-new-tests-in-the-project).

## What to add and not to add to this folder?

#### What to add

- [MSW Handlers](#2-create-a-new-handler-file)
- [MSW Response Data Mocks](#4-create-a-new-response-data-mock-file)
- [Integration Tests](#2-integration-tests)
- [Custom Render Configs](#custom-render)

#### What not to add

- [Unit Tests](#1-unit-tests)
- Components

## MSW

The [MSW (Mock Service Worker)](https://mswjs.io/) is a tooling to help with mocking of API's, it intercept the request and returns a response with mocked data, this is helpful because isn't necessary mock `axios`, `fetcher` or another libs that handle with requests. Also is possible to add some business logics to handle with requests.

### How to create a new handler to MSW

#### 1. Create a new folder in `/msw/paths` directory

To create a new handler, create a new folder in [`/msw/paths`](./msw/paths/) directory, the name of the folder must be the path of the request, for example, if the request is `https://api.devopness.com/users`, the folder name must be `users`.

#### 2. Create a new handler file

Inside the folder created in the step 1, create a new file with the name `handlers.ts`, this file must have all handlers of the path.

#### 3. Create a new handler

Inside the file created in the step 2, create a new handler, the handler must be a function a `rest.<request-type>` function, for example:

```ts
import { makeUrl } from 'src/helpers/makeUrl'

export const getUserById = rest.get(
  // The `makeUrl` function is used to safely concatenate urls
  `${process.env.DEVOPNESS_URL_API}/users/:userId`,
  (req, res, ctx) => {
    switch (req.params.userId) {
      case '1':
        // userResponseMock is a response data mock that will be create in the step 5
        return res(ctx.status(200), ctx.json(userResponseMock))

      case '2':
        return res(
          ctx.status(200),
          ctx.json({
            ...userResponseMock,
            id: 2,
          })
        )

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
```

#### 4. Create a new response data mock file

Inside the folder created in the step 1, create a new file with the name `responseMocks.ts`, this file must have all response data mocks of the path.

#### 5. Create a new response data mock

Inside the file created in the step 4, create a new response data mock, the response data mock must be a object with the response data, for example:

```ts
export const userResponseMock = {
  id: 1,
  name: 'John Doe',
}
```

#### 6. Export the handler

In the file `index.ts` inside the folder `/msw/paths`, export the handler created in the step 3, for example:

```ts
export * as usersHandlers from './users/handlers'
```

#### 7. Add the handler in the `handlers` array

In the file `server.ts` inside the folder `/msw`, add the handler created in the step 3 in the `handlers` array, for example:

```ts
import { usersHandlers } from './paths'

const handlers = [
  ...Object.values(usersHandlers),
]
```

## Custom Render

The [Custom Render](https://testing-library.com/docs/react-testing-library/setup/) is a way to create a new `render()` method from `@testing-library/react`. This is helpful because some components needs `Providers`, like `redux`, `styled-components`, so this custom render give to component the necessary `Providers`, with no necessity to mock anything.

### How to create a new tests in the project

#### 1. Unit tests

When create a new `unit test` is very important use the `Custom render`, also is necessary import all method of `@testing-library/react` from `tests-utils/custom-render`, for example:

<br/>

```ts
import { render, waitFor } from 'tests-utils/custom-render'

describe('MyComponent', () => {
  it('should render', () => {
    const { getByText } = render(<MyComponent />)

    expect(getByText('MyComponent')).toBeInTheDocument()
    expect(getByText('MyComponent')).toHaveStyle({ color: '#000' })
  })
})
```

<br/>

**e.g:** `unit tests` of components should be set side by side with the component `.tsx` file in `src` directory, with extension `.test.tsx`.

**Example:**

- src/components/MyComponent/index.tsx

- src/components/MyComponent/index.test.tsx

#### 2. Integration tests

When create a new `integration test` is very important use the `Custom render`, also is necessary import the `Custom render` from `tests-utils/custom-render`, for example:

<br/>

```ts
import { render, waitFor } from 'tests-utils/custom-render'

describe('MyComponent', () => {
  it('should render', () => {
    const { getByText } = render(<MyComponent />)

    waitFor(() => {
      expect(getByText('MyComponent')).toBeInTheDocument()
    })
  })
})
```

<br/>

**e.g:** `integration tests` of pages should be in the `tests/integration` folder, with extension `.test.tsx`. Following the same structure in the `src/pages` folder.

**Example:**

- src/pages/Applications/SSL/Details/index.tsx

- tests/integration/Applications/SSL/Details/index.test.tsx

## How run the tests

To run the tests, run the command `yarn test`, this command will run all tests in the project or you can run the command `yarn test {path}`, this command will run all tests in the path passed, for example, if you run the command `yarn test src/pages`, this command will run all tests in the folder `src/pages`.
