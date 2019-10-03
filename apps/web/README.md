# Devopness

[![pipeline status](https://gitlab.com/devopness/devopness-web-app/badges/devel/pipeline.svg)](https://gitlab.com/devopness/devopness-web-app/commits/devel)

This project is a running react project production-ready.

### App requirements

Install:

- `docker`
- `docker-compose`

Check the `docker` vs `docker-compose` [compatibility matrix](https://docs.docker.com/compose/compose-file/compose-versioning/#compatibility-matrix) to make sure your running version of docker supports the compose version specified in `./docker-compose.yml` at the root of this repo.

### How to?

#### Run
The best way to run this application it's by using docker-compose. After installing the packages mentioned above in your system you use the following commands:

```sh
# Run in development mode
docker-compose up

# Run only the app
docker-compose up app

# Run only the app creating a new build of it
docker-compose up --build app
```

#### Change environments

Our development config is centralized at our Dockerfile, that means that, if you wanna test new ENV configurations you need only to change or add the new variable at `Dockerfile` at the base of this project.
To mannage production variables call an Administrator.

---

Access the running app
The app container will be listening to HTTP requests on port 9000.
Open a web browser and navigate to `http://localhost:9000`

---

Check the `/docs` folder above to see the Markdown files.
Have a nice coding! 😎
