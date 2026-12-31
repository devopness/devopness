---
title: Services
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

A **service** is software that runs on your servers and supports your applications, such as a database or a web server. You choose the service and its version, and Devopness installs and manages it on the servers you select.

For example, a Laravel shop can store its orders in MySQL, and a Python API can store its data in PostgreSQL. Both can use Redis to keep frequently used data ready for fast access.

## About

- Add a service yourself when your application needs one, such as a database to store user accounts or Redis to speed up repeated requests
- Each service belongs to one environment, and you can deploy the same service to one or more servers in that environment
- In the web app, you can add each combination of service type and version only once per environment. For example, you add MySQL 8.0 once to Production and deploy it to every server in Production that needs it
- When you add a service in the web app, Devopness sets the service to start when it's installed and to start again whenever the server starts

## Available services

| Service               | What it's for                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------ |
| MySQL, PostgreSQL     | Store data that your application saves and reads, such as users and orders                                   |
| Redis                 | Store data in memory, for example to speed up repeated requests or hold jobs waiting for a background worker |
| NGINX                 | Receive requests from visitors' browsers and send them to your application                                   |
| PHP-FPM               | Run PHP applications, such as Laravel                                                                        |
| Docker                | Run applications packaged together with everything they need to run                                          |
| Supervisor            | Keep background workers running                                                                              |
| UFW                   | Control which connections can reach a server                                                                 |
| New Relic Infra Agent | Collect information about a server for monitoring in New Relic                                               |

## Services that Devopness adds for you

You may see services in your environment that you didn't add. Devopness adds some services when another resource needs them:

- Devopness adds **NGINX** when it sets up a server and when you deploy a [virtual host](/docs/virtual-hosts)
- Devopness adds **PHP-FPM** or **Docker** before deploying a PHP or Docker application
- Devopness adds **Supervisor** before deploying a [daemon](/docs/daemons), which is a background worker
- When you deploy [network rules](/docs/network-rules) to an existing server that you connected as `VPS/Self Hosted`, Devopness adds **UFW**
- On servers Devopness created, such as an AWS EC2 instance or a Hetzner server, Devopness applies network rules with your cloud provider's firewall

On the service's **Details** tab, **Auto Generated** shows whether Devopness added the service.

## Why this exists

Installing a database or web server means signing in to each server and running the setup commands yourself. Devopness does this work for you on every server you select, from the web app, the API or an AI agent.

From Devopness, you can start, stop and restart a service, reload its configuration, and check its status. You can also add [variables](/docs/variables) and configuration [files](/docs/files) to a service.

## Relationship to other concepts

- **[Environments](/docs/environments):** keep services separate, so Development and Production can use different databases
- **[Servers](/docs/servers):** run the services you deploy to them. A service and an application can run on the same server or on different servers
- **[Applications](/docs/applications):** use services, for example to save data. A service's **Applications** tab lists the applications linked to it
- **[Daemons](/docs/daemons) and [cron jobs](/docs/cronjobs):** run your own background commands, either continuously or on a schedule. Services are software packages that Devopness installs

## First path in this section

1. [Add a server](/docs/servers/add-server) to the environment where your application runs
2. [Add a service](/docs/services/add-service): choose the service and version your application needs
3. Deploy the service to the servers that should run it. See [Run a pipeline](/docs/pipelines/run-pipeline) for help with deploys
4. [Add an application](/docs/applications/add-application) and [deploy it](/docs/applications/deploy-application), with the settings your application needs to use the service
5. Check the service's **Applications** and **Daemons** tabs before you stop or [remove](/docs/services/remove-service) it

## Start here

- [Add a service](/docs/services/add-service)
- [View a server](/docs/servers/view-server) to see the services on that server
- [Remove a service](/docs/services/remove-service)
