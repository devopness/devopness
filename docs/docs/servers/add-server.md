---
title: Add a Server
links:
  overview:
  quickstart:
  previous: credentials/add-credential
  next: applications/add-application
  guides:
  related:
    - servers/add-aws-server
    - servers/add-azure-server
    - servers/add-digitalocean-server
    - servers/add-gcp-server
    - servers/add-existing-server
  featured:
required_permissions:
  - server:create
---

Devopness can create a new server in your own cloud account or connect one you already have. Either way, it sets up the server and adds it to your environment.

## Goal

Get a server that's set up and ready for your apps, databases, background workers and scheduled jobs.

## Prerequisites

- A project and an environment for the server
- Permission to create servers in that environment (`server:create`)

## What you need

Choose whether to create a new server or connect one you already have.

### Create a new server

Choose this if you want Devopness to create the server for you. You pick the region, size and Linux version, and Devopness creates the server in your cloud account.

You need a [cloud provider credential](/docs/credentials/add-credential) for the provider you choose.

| Provider                    | Guide                                                                |
| --------------------------- | -------------------------------------------------------------------- |
| Amazon Web Services (AWS)   | [Add an AWS server](/docs/servers/add-aws-server)                    |
| Microsoft Azure             | [Add an Azure server](/docs/servers/add-azure-server)                |
| DigitalOcean                | [Add a DigitalOcean server](/docs/servers/add-digitalocean-server)   |
| Google Cloud Platform (GCP) | [Add a GCP server](/docs/servers/add-gcp-server)                     |
| Hetzner                     | [Add a Hetzner credential](/docs/credentials/add-hetzner-credential) |

For Hetzner, add the credential, then click **ADD SERVER** and choose `Hetzner` as the cloud provider. The rest of the steps are the same as in the other guides.

### Connect an existing server

Choose this if you already have a server, such as a VPS from another provider. In Devopness, this option is called `VPS/Self Hosted`.

You need:

- The server's public IP address
- The SSH port
- `root` access to the server, to run the connect command

:::warning

During setup, Devopness creates a `devopness` user on the server and updates common software packages. These changes can affect what's already running, so we don't recommend connecting a server that's used in production.

:::

Follow [Add an existing server](/docs/servers/add-existing-server).

## Using Devopness MCP

Try these examples in Devopness MCP:

- "Create a server on AWS in the Staging environment of project `acme-platform`, using the credential `acme-aws-staging`."
- "List the servers in the Production environment of project `acme-platform`."

## After you save

Devopness creates the server if it's new, sets it up, and adds it to your environment. For an existing server, setup starts after you run the connect command.

You can follow the progress in the [server logs](/docs/servers/check-server-provision-logs).

## Verify

You're done when the `Configure` action (`server:configure`) shows `Completed` in the [server logs](/docs/servers/check-server-provision-logs) and the server's status is `running` in your [server list](/docs/servers/list-servers).

## Common issues

- **No credential to choose for your cloud provider:** [add a credential](/docs/credentials/add-credential) for that provider in your environment
- **`Error establishing a SSH connection to server`:** check the IP address and SSH port, and make sure the server allows SSH connections from outside
- **Setup fails:** open the [server logs](/docs/servers/check-server-provision-logs) to see which step failed

## What to do next

- [Add an application](/docs/applications/add-application) and [deploy it](/docs/applications/deploy-application)
- [Add a service](/docs/services/add-service), such as a database
- If Devopness created the server, read [how to manage it in Devopness](/docs/servers#manage-provisioned-servers-in-devopness)
