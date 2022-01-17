# Devopness Web

[![pipeline status](https://gitlab.com/devopness/devopness-web-app/badges/devel/pipeline.svg)](https://gitlab.com/devopness/devopness-web-app/commits/devel)

`Devopness` aims to drastically change the way software developers deploy applications and manage on-premise and cloud servers in a secure and performant fashion.

By streamlining essential DevOps practices we're making first-class software deployment and server management tools accessible and affordable to every developer in the world.

This project is the `Devopness` frontend web application.

## Setup

- In a terminal window, run `yarn -v` and `node -v` to make sure you have the latest stable versions of Yarn and Node.js® installed. If any of those commands are not available, execute the steps below to install them:
    - Install [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) (it's recommended that you install it via [`nvm`](https://github.com/nvm-sh/nvm#installing-and-updating));
    - Then, configure `nodejs` using `npm`, and check the version installed using `node -v`;
    - And last, install the package [`yarn`](https://yarnpkg.com/getting-started/install);
- Clone this repo;
- In the project root folder, run `yarn install` or `npm install` in order to install all dependencies;
- In the project root folder, copy the contents of the `.env.example` file to a new `.env` file;
- In the `.env` file, set the URL of the API server to be used by your instance of this web app.

**Example:**
```
API_BASE_URL ='https://staging-api.devopness.com'
```

> Note: The application needs to be rebuilt and restarted in order to have the changes reloaded from the `.env` file.

## Code style:
In order to ensure the same code style for every contributor, we use [Eslint](https://eslint.org/) and [Prettier](https://prettier.io/),
and you need to add these extensions to your VS Code.

## Useful commands

### yarn start
Start the project as a `Node.js®` app in development mode.

### yarn build
Just build the application assets in production mode, without starting it.

### yarn serve
Start a local server loading the pre-built assets and serve the app as a static HTML site.

After the app has been started, open a web browser and navigate to `http://localhost:9000`.

> If you want to change the local server URL port from `9000` to another port number, simply edit the `start` script defined in `package.json`.

## Contributing

Contributions to this project are always welcome.
Before you start reporting issues or committing new features and bug fixes, please read - and make sure you agree to - the contents of the following docs:

- [Code of Conduct](docs/CODE_OF_CONDUCT.md)
- [Coding Standards](TO BE DONE)
- [Branching model and Git Best Practices](docs/git.md)

---

Have a nice coding! 😎
