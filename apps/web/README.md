# Devopness Web

[![pipeline status](https://gitlab.com/devopness/devopness-web-app/badges/devel/pipeline.svg)](https://gitlab.com/devopness/devopness-web-app/commits/devel)

`Devopness` aims to drastically change the way software developers deploy applications and manage on-premise and cloud servers in a secure and performant fashion.

By streamlining essential DevOps practices we're making first-class software deployment and server management tools accessible and affordable to every developer in the world.

This project is the `Devopness` frontend web application.

## Setup

- In a terminal window, run `yarn -v` and `node -v` to make sure you have the latest stable versions of Yarn and Node.js® installed. If any of those commands are not available, execute the steps below to install them:
  - Then, configure `nodejs` using `npm`, and check the version installed using `node -v`;
  - And last, install the package [`yarn`](https://yarnpkg.com/getting-started/install);
- Clone this repo;
- In the project root folder:
  - Run `yarn install` in order to install all dependencies;
  - Copy the contents of the `.env.example` file to a new `.env` file;
- In the `.env` file, set the URL of the API server to be used by your instance of this web app.

**Example:**

```
API_BASE_URL='https://staging-api.devopness.com'
```

> Note: The application needs to be rebuilt and restarted in order to have the changes reloaded from the `.env` file. Please, check out the next section for commands for that.

## Useful commands

### yarn start

Start the project as a `Node.js®` app in development mode.

### yarn build

Just build the application assets in production mode, without starting it.

### yarn serve

Start a local server loading the pre-built assets and serve the app as a static HTML site.

After the app has been started, open a web browser and navigate to `http://localhost:9000`.

> If you want to change the local server URL port from `9000` to another port number, simply edit the `start` script defined in `package.json`.

### Docker Setup

- To build an image with static files (Production Environment)

```shell
yarn docker:build-as-html
```

- To build an image with Node.js (Production Environment)

```shell
yarn docker:build-as-node
```

- To initialize a local Docker container from devopness-web image

```shell
yarn docker:run
```

> Note: The commands docker:build-as-html or docker:build-as-node will create a local image called devopness-web

## Code style:

In order to ensure a uniform code style throughout the repository, we use [Eslint](https://eslint.org/) and [Prettier](https://prettier.io/). Both solutions can be promptly integrated into your favorite editor (this is the recommended way to use them).

Integrate ESlint and Prettier in your IDE so that while you are coding you will be driven to style the code in accordance with our standard, it is not mandatory though, as your code will be formatted in the pre-commit stage these plugins are meant just to help you out

If you are using an IDE which supports Prettier make sure to set prettier as your default formatter, on VS Code you can do it by clicking with the right button in a javascript file and selecting `Format Document With...` and then `Configure Default Formatter` selecting `Prettier - Code Formatter` to be your `default` code formatter

Check out [ESLint Editor Integration](https://eslint.org/docs/user-guide/integrations#editors) and [Prettier Editor Integration](https://prettier.io/docs/en/editors.html) for further instructions.

## How to create a new module using redux on the Devopness Web App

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
    - <new-module>
      - constants
      - epics
      - reducer
      - index
```

With this in mind, the following step-by-step could help you implement a new redux module:

1. Create the folder `src/redux/<new-module>`;

2. Create `src/redux/<new-module>/constants.ts` exporting the actions you want your module to have;

   2.1. Note: the `constants` file should follow the previously mentioned Duck Pattern.

3. Create `src/redux/<new-module>/reducer.ts` with the switch/case structure to determine what will happen according to the actions created;

4. Create `src/services/devopness/<new-module>` and implement the functions that will communicate with the API.

5. Create `src/redux/<new-module>/epics.ts` so the actions can send requests to the API, using the file created on step 4.

6. Create the file `src/redux/<new-module>/index.ts` and the functions that will dispatch the actions created in the constants file.

7. Update `src/redux/root.ts` by including the <new-module> files into it.

   7.1. Note: this is necessary to make all the new module's actions available throughout our application.

8. Update `src/redux/type.d.ts` including the new module types into the global type interface.

   8.1 Note: this step is necessary since we are using TypeScript.

## Contributing

Contributions to this project are always welcome.
Before you start reporting issues or committing new features and bug fixes, please read - and make sure you agree to - the contents of the following docs:

- [Code of Conduct](docs/CODE_OF_CONDUCT.md)
- [Coding Standards](TO BE DONE)
- [Branching model and Git Best Practices](docs/git.md)

---

Have a nice coding! 😎
