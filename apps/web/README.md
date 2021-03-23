# Devopness Web

[![pipeline status](https://gitlab.com/devopness/devopness-web-app/badges/devel/pipeline.svg)](https://gitlab.com/devopness/devopness-web-app/commits/devel)

`Devopness` aims to drastically change the way software developers deploy applications and manage on-premise and cloud servers in a secure and performant fashion.

By streamlining essential DevOps practices we're making first class software deployment and server management tools accessible and affordable to every developer in the world.

This project is the `Devopness` frontend web application.

## Setup

- In a terminal window run `yarn -v` to make sure you have `Node.js®` and `yarn` installed
- Clone this repo
- In the project root folder run `yarn` or `npm install` in order to install all dependencies
- In the project root folder copy the contents of `.env.example` file to a new `.env` file
- In the `.env` file set the URL of the API server to be used by your instance of this web app

**Example:**
```
API_BASE_URL ='https://test-api.devopness.com'
```

> Note: The application needs to be rebuilt and restarted to recognize changes in the `.env` file

## Code style:
in order to ensure the same code style for every contributor we use [Eslint](https://eslint.org/) and [Prettier](https://prettier.io/)
and you need to add these extensions on your vs code

## Useful commands

### yarn start
Start the project as a `Node.js®` app in development mode

### yarn build
Just build the application assets in production mode, without starting it

### yarn serve
Start a local server loading the pre-built assets and serve the app as a static HTML site

After the app has been started open a web browser and navigate to `http://localhost:9000`

> If you want to change the local server URL port from `9000` to another port number, simply edit the `start` script defined in `package.json`.

## Contributing

Contributions to this project are always welcome.
Before start reporting issues or committing new features and bug fixes please read - and make sure you agree to - the contents of the following docs:

- [Code of conduct](docs/CODE_OF_CONDUCT.md)
- [Coding standards](TO BE DONE)
- [Branching model and Git Best Practices](docs/git.md)

---

Have a nice coding! 😎
