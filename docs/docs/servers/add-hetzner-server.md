---
title: Add a Server to Hetzner
links:
  overview:
  quickstart:
  previous: servers/add-server
  next: servers/check-server-provision-logs
  guides:
  related:
  featured:
required_permissions:
  - server:create
---

Devopness can create a server in your Hetzner Cloud project, set it up, and add it to your environment.

## Goal

Get a new Hetzner server that's set up and ready for your apps, databases, background workers and scheduled jobs.

## Prerequisites

- A project and an environment for the server
- Permission to create servers in that environment (`server:create`)

## What you need

- **Credential:** the Hetzner credential Devopness uses to create the server. If you don't have one, follow [Add a Hetzner credential](/docs/credentials/add-hetzner-credential)
- **Region:** the Hetzner location for the server. Choose one close to your users
- **Instance type:** the processors and memory of the server
- **Server OS:** the Linux distribution and version
- **Name:** a name that helps you recognize the server, such as `acme-platform-staging`

## Steps

1. In Devopness, open your project and select your environment
1. If your environment has no servers yet, click `Add Server`. Otherwise, on the `Servers` card, click `View`, then click `ADD SERVER`
1. In `Cloud Provider`, choose `Hetzner`
1. Select a `Credential`, then click `NEXT`
1. Follow the prompts to choose the region, the instance type, the operating system and the server name
1. Review the server details and click `CONFIRM`

## Using Devopness MCP

Try these examples in Devopness MCP:

- "Create a server on Hetzner in the Staging environment of project `acme-platform`, using the credential `acme-hetzner-staging`."
- "List the servers in the Staging environment of project `acme-platform`."

## After you save

Devopness creates the server in your Hetzner Cloud project, sets it up, and adds it to your environment.

You can follow the progress in the [server logs](/docs/servers/check-server-provision-logs).

## Verify

You're done when the `Configure` action (`server:configure`) shows `Completed` in the [server logs](/docs/servers/check-server-provision-logs) and the server's status is `running` in your [server list](/docs/servers/list-servers).

## Find the server in the Hetzner Console

1. Log in to the [Hetzner Console](https://console.hetzner.com/projects)
1. Select the project where you created the API token for your credential
1. In the left navigation panel, click `Servers`
1. Find the server with the name you chose in Devopness

## Common issues

- **No Hetzner credential to choose:** [add a Hetzner credential](/docs/credentials/add-hetzner-credential) in your environment
- **The server isn't in the Hetzner Console:** check that you opened the Hetzner project where you created the API token. Each token belongs to only one project
- **Setup fails:** open the [server logs](/docs/servers/check-server-provision-logs) to see which step failed

## What to do next

- [Add an application](/docs/applications/add-application) and [deploy it](/docs/applications/deploy-application)
- [Add a service](/docs/services/add-service), such as a database
- Read [how to manage the server in Devopness](/docs/servers#manage-provisioned-servers-in-devopness)
