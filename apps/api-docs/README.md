# Devopness API Documentation

[![CI - API Docs](https://github.com/devopness/devopness/actions/workflows/ci-app-api-docs.yml/badge.svg)](https://github.com/devopness/devopness/actions/workflows/ci-app-api-docs.yml)

This is the source code for the [public Devopness API documentation](https://api-docs.devopness.com).

In this file we keep internal documentation for API development team and contributors.

## Table of Contents
- [About Devopness](#about-devopness)
- [Architecture Design Goals](#architecture-design-goals)
- [Usage](#usage)
  - [Build with Docker](#build-and-run-with-docker)
  - [Build without Docker](#build-and-run-without-docker)
- [API Documentation](#add-documentation-for-an-api-endpoint)
- [Validation & Testing](#validation--testing)
- [API Naming Conventions](#api-naming-conventions)

## About Devopness
`Devopness` aims to drastically change the way people manage applications and cloud infrastructure, in a secure and performant fashion.

By streamlining essential DevOps practices, we're making first-class software deployment and cloud infrastructure management tools accessible and affordable to every person in the world.

# Architecture Design goals:
## Be a consistent API and easy to integrate with
Every developer in the world should, just by following the instructions on this API documentation, be able to integrate with the Devopness API.

## Standardized
Each endpoint documented here must have a consistent operation name defined by its `operationId`.
The operation name must be aligned with the endpoint HTTP method.
For more details and reference see the existing [endpoints specs](docs/spec).

# Usage

Make a copy of `.env.example` and name it `.env`, placing it at the root of the project.

## Build and run, with Docker
### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop/)
- [make](https://www.gnu.org/software/make/)
  - `make` is pre-installed in most Linux systems.
  - In `macOS` it is included as part of the `Xcode` command line utils. It can be installed with the following command:
  ```
  xcode-select --install
  ```

## Generate docs
```bash
make build
```

## Run the application server
```bash
make dev
```

## Build and run, without Docker
### Install dependencies
```shell
npm ci
```

### Generate docs
```shell
npm run build
```

### Generate docs and initialize a local server
By default, the server listens on port 9090, as defined by the `api-docs-serve` npm script in [package.json](package.json).

```shell
npm run api-docs-serve
```

### Run tests
```shell
npm run api-test
```

## Add documentation for an API endpoint
1. Define the endpoint and any models in the `devopness-api` repository and regenerate its API docs files. The API spec sync workflow imports these files from S3 into `docs/spec/auto-generated/`. The endpoint YAML files live in [`docs/spec/auto-generated/endpoints/`](docs/spec/auto-generated/endpoints/).
2. If the endpoint introduces a new tag, add it to `tags` and the appropriate group in `x-tagGroups` in [`docs/spec/api-docs.yaml`](docs/spec/api-docs.yaml).
3. Run `npm run api-build-spec` from `apps/api-docs`. It copies the generated `paths.yaml` and `data-models.yaml` into `docs/spec/` and resolves their references from `api-docs.yaml`. The build uses the generated endpoints and ignores the manual `docs/spec/endpoints/` directory.

## Validation & testing
The API docs are validated and tested against a live back end using [dredd](https://dredd.org) and a few custom hooks.
By running the `build` npm script, one should already go through the dredd validation and testing flow.
A comprehensive section on automated testing and troubleshooting tests is available in the `automated_testing.md` file.


## API naming conventions
The rules listed below use the *object* and *entity* terminology. The former represents data payloads sent between a client and the server; the latter describes an API concept. Multiple objects can refer to the same entity. Objects can represent entities partially or entirely.

- **URL path parameters referring to object IDs** need to be in the form `{entity_type}_id`. For instance, the URL path `/logs/deployments/{deployment_id}/steps/{deployment_step_id}` contains two id parameters: one for a "Deployment" entity and another for a "Deployment Step" entity.

- **Payload schema references** should have the `#/components/schemas/{ObjectType}` form. This applies for both request body parameters and response body values. For example: `#/components/schemas/DeploymentStep` refers to a `DeploymentStep` object, describing a "Deployment Step" entity.

- **Payload parameters to routes that create or update entities** have a suffix that indicates the operation made on the entity: either `-Create` or `-Update`. This can be observed in the "Project" entity: the `addProject` route has a `ProjectCreate` object as parameter, which includes only fields used when creating a server; the `updateProject` route takes a `ProjectUpdate` parameter, which only contains fields that can be updated by the user; the `getProject` route returns a `Project` object, which contains all the visible fields for a "Project" entity. Very often, those schemas can be reused through [OpenAPI schema inheritance](https://swagger.io/docs/specification/data-models/inheritance-and-polymorphism/).

- **The operationId of a route** should refer to what operation is being made on which entities. Some good examples are: the `linkServerToEnvironment` route links a "Server" to an "Environment"; the `addServerToProject` routes add a "Server" to a "Project"; the `addProject` route creates a "Project".
