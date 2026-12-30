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

Add Linux compute to your environment so Devopness can configure it and you can run applications, databases, background workers, and scheduled jobs on it.

## Goal

Get a Linux server configured by Devopness in your environment, ready to run your applications, databases, background workers and scheduled jobs.

## Prerequisites

- You are in the correct project and environment
- Permission to create servers in your environment (`server:create`)

## What you need

Choose whether to create a new server or connect one you already have.

### Provision on a cloud provider

Devopness creates the server in your cloud account with the region, instance size, and Linux version you choose, using your cloud credential, and configures it for you.

Use this when you want a new VM sized for your environment and managed from Devopness.

You need a [cloud provider credential](/docs/credentials/add-credential) for the provider you choose.
Each provider guide links to the credential page when you still need one.

| Provider                    | Guide                                                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Amazon Web Services (AWS)   | [Add an AWS server](/docs/servers/add-aws-server)                                                                                                                                                      |
| Microsoft Azure             | [Add an Azure server](/docs/servers/add-azure-server)                                                                                                                                                  |
| DigitalOcean                | [Add a DigitalOcean server](/docs/servers/add-digitalocean-server)                                                                                                                                     |
| Google Cloud Platform (GCP) | [Add a GCP server](/docs/servers/add-gcp-server)                                                                                                                                                       |
| Hetzner                     | [Add a Hetzner credential](/docs/credentials/add-hetzner-credential), then choose `Hetzner` as cloud provider on **ADD SERVER** (same flow as the other provider guides after you select the provider) |

### Connect an existing server (VPS / self-hosted)

Devopness connects to the machine and configures it when you complete the connect flow in the existing-server guide.

You need the server's public IP address, SSH port, and root access for the connect command.

Use this when the machine lives outside Devopness provisioning, or you rent a VPS from any host.

- [Add an existing server](/docs/servers/add-existing-server)

That guide warns that connecting a server already in use can replace its existing configuration during setup.
Read it before you point Devopness at a live machine.

## After you save

Devopness creates the cloud VM when you provision a new server, runs setup on the machine, and adds the server to your environment. When you connect an existing server, it runs setup after you run the connect command on the host. [Check server provision logs](/docs/servers/check-server-provision-logs) to follow those actions.

## Using Devopness MCP

Try these prompts in Devopness MCP:

- "List servers in the Production environment."
- "In project `acme-platform`, Staging environment, create a cloud server on AWS using credential `acme-aws-staging`."

## Verify

You're done when the server appears in your environment's [server list](/docs/servers/list-servers) and the related setup actions show `Completed` (see [check server provision logs](/docs/servers/check-server-provision-logs)).

## Common issues

- **No credential listed for a cloud provider:** [add a credential](/docs/credentials/add-credential) for that provider in your environment first

## What to do next

- For servers Devopness provisioned, manage start, stop, restart, and remove in Devopness instead of the cloud provider console. See [Manage provisioned servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness)
- [Add an application](/docs/applications/add-application), then [deploy](/docs/applications/deploy-application)
- [List servers](/docs/servers/list-servers) to inspect hosts in your environment
