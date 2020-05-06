# Devopness Web

[![pipeline status](https://gitlab.com/devopness/devopness-web-app/badges/devel/pipeline.svg)](https://gitlab.com/devopness/devopness-web-app/commits/devel)

`Devopness` aims to drastically change the way software developers deploy applications and manage on-premise and cloud servers in a secure and performant fashion.

By streamlining essential DevOps practices we're making first class software deployment and server management tools accessible and affordable to every developer in the world.

This project is the `Devopness` frontend web application.

## Getting started

To get the frontend running locally:

- Ensure you have `Node.js®` and `yarn` installed
- Clone this repo
- From a terminal window, execute the following commands:
  - `yarn install` to get all required dependencies
  - `yarn start` to start the application as a `Node.js®` app, in debug mode
  - `yarn build` to just build the application assets in production mode, without starting it
  - `yarn serve` to start a local server loading the pre-built assets and run the app as a static HTML site

Open a web browser and navigate to `http://localhost:9000`

If you want to change the local server URL port from `9000` to another port number, simply edit the `start` script defined in `package.json`.

## Making requests to the backend API
This application makes HTTP requests to a live API server at the URL efined by the `API_BASE_URL` environment variable.

If you want to change the API URL to make requests to another API server, just set the value of `API_BASE_URL` in the `.env` file at the root of this repository, and start the application again by running `yarn start` or `yarn build`

## Contributing

Contributions to this project are always welcome.
Before start reporting issues or committing new features and bug fixes please read - and make sure you agree - with the contents of the following docs:

- [Code of conduct](https://gitlab.com/devopness/devopness-web-app/-/blob/devel/docs/CODE_OF_CONDUCT.md)
- [Coding standards](TO BE DONE)
- [Branching model and Git Best Practices](link to Pedro's document after this branch is merged into devel)

---

Have a nice coding! 😎
