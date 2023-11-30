# Devopness Web

[![CI pipeline status](https://github.com/devopness/devopness-web-app/actions/workflows/lint-pr-title.yml/badge.svg)]([https://github.com/devopness/devopness/actions/workflows/sdk-javascript-ci.yml](https://github.com/devopness/devopness-web-app/actions/workflows/lint-pr-title.yml))

`Devopness` aims to drastically change the way software developers deploy applications and manage cloud infrastructure resources, in a secure and performant fashion.

By streamlining essential DevOps practices we're making first-class software deployment and server management tools accessible and affordable to every developer in the world.

This project is the `Devopness` frontend web application.

# Development & Testing - Docker, recommended

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop/)
- [make](https://www.gnu.org/software/make/)
  - `make` is pre-installed in most Linux systems.
  - In `macOS` it is included as part of the `Xcode` command line utils. It can be installed with the following command:
  ```
  xcode-select --install
  ```
- [Node.js](https://nodejs.org) - Required as `husky` needs `npx` available on git pre-commit hooks
  - [nvm](https://github.com/nvm-sh/nvm/blob/master/README.md#installing-and-updating) is recommended, as it makes it easier to switch between `Node.js` versions

## Setup local environment

Build dev image with development tools similar to tech stack used in CI/CD:

```bash
# just build the dev image. Once this succeeds an image will be available
# with dependencies already installed in `node_modules` folder
# P.S.: if you host OS is different from container OS, the `node_modules`
# in your host will be updated by `yarn` to use container OS versions of
# all packages
make build
```

### Setup environment variables

Make sure you have a valid `.env` file and adjust its variable values, if needed.
If a `.env` file is not present in your local environment, just copy `.env.example` to create a `.env`:

```bash
cp .env.example .env
```

## Run tests in local environment

```bash
# run tests, using image built with `make build`
# if image is not built, this command will build it
make test
```

## Run the application in dev mode

```bash
# start the application in dev mode with hot reload enabled
make dev
```

# Setup and run in local machine with Node.js, without Docker

- In a terminal window, run `yarn -v` and `node -v` to make sure you have the latest stable versions of Yarn and Node.js® installed. If any of those commands are not available, execute the steps below to install them:
  - Then, configure `nodejs` using `npm`, and check the version installed using `node -v`;
  - And last, install the package [`yarn`](https://yarnpkg.com/getting-started/install);
  - In macOS system homebrew can be used:
  ```
  brew install yarn
  ```
- Clone this repo;
- In the project root folder:
  - Run `yarn install` in order to install all dependencies;
  - Copy the contents of the `.env.example` file to a new `.env` file;
- In the `.env` file, set the URL of the API server to be used by your instance of this web app.

**Example:**

```
DEVOPNESS_URL_API="https://staging-api.devopness.com"
```

> Note: The application needs to be rebuilt and restarted in order to have the changes reloaded from the `.env` file. Please, check out the next section for commands for that.

## Useful commands

### yarn start

Start the project as a `Node.js®` app in development mode.

### yarn build

Build the application assets in production mode, without starting it.

### yarn serve

Start a local server loading the pre-built assets and serve the app as a static HTML site.

After the app has been started, open a web browser and navigate to `http://localhost:9000`.

> If you want to change the local server URL port from `9000` to another port number, simply edit the `start` script defined in `package.json` or run command with port param example: `yarn start -p 9999`.

## Code style:

In order to ensure a uniform code style throughout the repository, we use [Eslint](https://eslint.org/) and [Prettier](https://prettier.io/). Both solutions can be promptly integrated into your favorite editor (this is the recommended way to use them).

Integrate ESlint and Prettier in your IDE so that while you are coding you will be driven to style the code in accordance with our standard, it is not mandatory though, as your code will be formatted in the pre-commit stage these plugins are meant just to help you out.

If you are using an IDE which supports Prettier make sure to set prettier as your default formatter, on VS Code you can do it by clicking with the right button in a javascript file and selecting `Format Document With...` and then `Configure Default Formatter` selecting `Prettier - Code Formatter` to be your `default` code formatter.

Check out [ESLint Editor Integration](https://eslint.org/docs/user-guide/integrations#editors) and [Prettier Editor Integration](https://prettier.io/docs/en/editors.html) for further instructions.

## How to create a new module using redux on the Devopness Web App

> Note: Deprecated, go to section: [How to create a new module using SWR](https://gitlab.com/devopness/devopness-web-app/-/blob/devel/README.md#how-to-create-a-new-module-using-swr)

Our application uses Redux as a single source of truth in terms of state management. That means one thing: every re-renderization of our application's pages must be triggered by actions registered in our Redux store. Speaking of store, our Redux Architecture was implemented following the "Duck Pattern". This is a famous pattern which helps applications escalate fast and while keeping the code maintainable. You can read more about this pattern on its [Creator's Github repository](https://github.com/erikras/ducks-modular-redux). With that said, let us get to work.
Every single module of our application which relies on redux to re-render consists of four archives: `constants`, `reducers`, `epics` and `index`. A short abstract of each file's existence purpose is provided below:

1. Constants: as the name suggests, this is the file where we define our actions, which are constants that trigger functions and eventually pages re-renders.
2. Reducers: reducers are similar to pipelines, which will lead the course of our application according to which action was triggered. This file contains functions such as CRUD.

3. Epics: in our application, epics are the interface that establishes the communication between our Web App and the API (SDK). The module's actions will trigger a request to the API through an epic function.
4. Index: the entrypoint of our redux architecture. Here, the payload of an action is mounted and sent to the files described above.

### The step-by-step

The structure below showcases how our folders are distributed in the Devopness Web App. As you can see, every module has its redux logic packaged in a folder, which carries the name of that module. All those folders are contained in the redux folder.

```md
- src
  - app
  - assets
    .
    .
    .
  - redux
    - <newModule>
      - constants
      - epics
      - reducer
      - index
```

With this in mind, the following step-by-step could help you implement a new redux module:

1.  Create the folder `src/redux/<newModule>`;

2.  Create `src/redux/<newModule>/constants.ts` exporting the actions you want your module to have;

    2.1. Note: the `constants` file should follow the previously mentioned Duck Pattern.

3.  Create `src/redux/<newModule>/reducer.ts` with the switch/case structure to determine what will happen according to the actions created;

4.  Create `src/services/devopness/<newModule>` and implement the functions that will communicate with the API.

5.  Create `src/redux/<newModule>/epics.ts` so the actions can send requests to the API, using the file created on step 4.

6.  Create the file `src/redux/<newModule>/index.ts` and the functions that will dispatch the actions created in the constants file.

7.  Update `src/redux/root.ts` by including the <newModule> files into it.

    7.1. Note: this is necessary to make all the new module's actions available throughout our application.

8.  Update `src/redux/type.d.ts` including the new module types into the global type interface.

    8.1 Note: this step is necessary since we are using TypeScript.

           fetcher,

## How to create a new module using SWR on the Devopness Web App

### The step-by-step

The structure below shows how our folders are distributed in the Devopness Web App. As you can see, each module can have two `hooks`, which carry the name of that module, one singular and suffixed with `List`. The singular `hook` is used for data manipulation, ie creating, editing and deleting. The suffixed `hook` is used to fetch lists of data.

```md
- src
  - app
  - assets
    .
    .
    .
  - services
    - hooks
      - Example.ts
      - ExampleList.ts
```

1.  To fetch a list of data

    1.1. Create a new file in `src/services/hooks/<newModules>List.ts`

    1.2. Create a function to SWR use with `fetcher`, example:

    ```ts
    const fetcher = async (pageNumber: number) =>
      devopnessApi.newModules.listNewModules(pageNumber)
    ```

    > Note: See the documentation for more details on fetching data: https://swr.vercel.app/docs/data-fetching

    1.3. Create a function to return the states that you need, using `useSWR` to fetch data, example:

    ```js
    const useNewModuleList = () => {
      const { data, error, mutate, isValidating } = useSWR(
        [
          pageNumber,
          `/newModule?page=${pageNumber}`
        ]
        fetcher,
      )

      return {
        data,
        error,
        mutate,
        isValidating
      }
    }
    ```

    > Note: Note that the function name starts with `use`, for code standardization
    > Note: The first parameter of the `SWR` is an `array` where the first items are the parameters used by the `fetcher` function, and the last one a string used just to make it clearer which key the `SWR` will use

2.  To create a new item

    2.1. Create a new file in `src/services/hooks/<newModule>.ts`

    2.2. Create a function to `SWR` use with fetcher, example:

    ```ts
    const fetcher = async (moduleId: number) =>
      devopnessApi.newModules.getNewModule(moduleId)
    ```

    > Note: I's recommended that this `fetcher` return a single data object
    > Note: See the documentation for more details on fetching data: https://swr.vercel.app/docs/data-fetching

    2.3. Create a function to return the states you need, using `useSWR` to fetch data and a `Function Scope` to perform item creation, example:

    ```js
    const useNewModules = (moduleId: number) => {
      const { data, error, mutate, isValidating } = useSWR(
        [
          moduleId ,
          `/newModule/${moduleId }`
        ]
        fetcher,
      )
      const [ isCreating, setIsCreating ] = useState(false)

      const create = async (
        data: any,
        callbackSuccess?: (response: ApiResponse) => void
        callbackError?: (error: Error) => void
      ) => {
        setIsCreating(true)

        handleApiMutate(
          async () => devopnessApi.projects.teams.addTeam(projectId, team),
          callbackSuccess,
          callbackError
        )

        setIsCreating(false)
      }

      return {
        data,
        error,
        mutate,
        isValidating,
        isCreating,
        create
      }
    }
    ```

    > Note: The last two parameters must be `callbacks`, the first on success and the second on error
    > Note: The first parameter of the `SWR` is an `array` where the first items are the parameters used by the `fetcher` function, and the last one a string used just to make it clearer which key the `SWR` will use

3.  To edit a item

    3.1 Check if the file `src/services/hooks/<newModule>.ts` already exists, if not, see how to create it in items 2.1. and 2.2. from the section [To create a new item](https://gitlab.com/devopness/devopness-web-app/-/blob/devel/README.md#to-create-a-new-item)

    3.2 Create a `Function Scope` to perform item edition, similar to [create](https://gitlab.com/devopness/devopness-web-app/-/blob/devel/README.md#to-create-a-new-item), changing only the parameters that will be used

4.  To delete a item
    4.1. Check if the file `src/services/hooks/<newModule>.ts` already exists, if not, see how to create it in items 2.1. and 2.2. from the section [To create a new item](https://gitlab.com/devopness/devopness-web-app/-/blob/devel/README.md#to-create-a-new-item)

    4.2. Create a `Function Scope` to perform item deletion, similar to [create](https://gitlab.com/devopness/devopness-web-app/-/blob/devel/README.md#to-create-a-new-item), changing only the parameters that will be used

## How to use `navigation` on the Devopness Web App

In this project we use `@reach/router` to handle navigation.

> Note: `@reach/router` will only receive bugfix updates going forward; so, to allow the web app to use more recent features related to routing/navigation, the project will be migrated to `React Router v6` in the future. Migration guide: https://reactrouter.com/en/main/upgrading/reach

### The step-by-step

1. In `src/app/components/Router/paths.ts`, create a variable with the path of the route and export it

```ts
const baseResourceTypePath = path.join('/resources', ':resourceType')
```

> Note: Create the path using `path.join` to avoid errors with the `/` character

2. In `src/app/components/Router/index.js`, create a new route by adding the following JSX element:

```jsx
<RouteWrapper
  path={baseResourceTypePath}
  Component={ResourceType.Summary}
  fallback={ResourceType.List}
/>
```

3. Start the project and test if the route is working in the browser

### Using `navigate` to redirect to a route

1. Import `useNavigate` from `@reach/router`
2. Use `useNavigate` to get the `navigate` function, example:

```jsx
import { useNavigate } from '@reach/router'

function Component() {
  const navigate = useNavigate()

  return <button onClick={() => navigate('/resources')}>Go to resources</button>
}
```

> Note: Do not use router functions from `RouteComponentProps`, e.g `navigate` and `location`, after migrating to `React Router v6` they will be removed

### Fetching `params` from a route

This section assumes the route `resource/:resourceType` declared in the previous step exists

1. Import `useParams` from `@reach/router`
2. Use `useParams` to get the `params`, example:

```tsx
import { useParams } from '@reach/router'
type ComponentParams = {
  resourceType: string
}
function Component() {
  const { resourceType } = useParams<ComponentParams>()

  return (<p>{resourceType}</p>)
}
```

> Note: Do not use params from `RouteComponentProps`, after migrating to `React Router v6` they will be removed

## Contributing

Contributions to this project are always welcome.
Before you start reporting issues or committing new features and bug fixes, please read - and make sure you agree to - the contents of the following docs:

- [Code of Conduct](docs/CODE_OF_CONDUCT.md)
- [Coding Standards](TO BE DONE)
- [Branching model and Git Best Practices](docs/git.md)

---

Have a nice coding! 😎
