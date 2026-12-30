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

Have a server connected to your environment, ready for you to deploy applications.

## Goal

Your environment has at least one server Devopness can run deploys and infrastructure actions on.

## Prerequisites

- You are in the correct project and environment
- Permission to create servers in your environment (`server:create`)

## What you need

Choose whether to create a new server or connect one you already have.

### Provision on a cloud provider

Devopness creates the server in your cloud account using your cloud credential.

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

Devopness connects to a machine you already control.

You need the server's public IP address, SSH port, and root access for the connect command in the existing-server guide.

Use this when the machine lives outside Devopness provisioning, or you rent a VPS from any host.

- [Add an existing server](/docs/servers/add-existing-server)

That guide warns that connecting a server already used in production can replace its existing configuration during setup.
Read it before you point Devopness at a live machine.

## Using Devopness MCP

Try these prompts in Devopness MCP:

- "List servers in the Production environment and tell me which are connected."
- "In project `acme-platform`, Staging environment, create a cloud server on AWS using credential `acme-aws-staging`."

## Verify

You're done when the server appears on your environment's [server list](/docs/servers/list-servers) and:

- **Cloud provision:** the `server:provision` action completes
- **Existing server:** the server shows as `Connected` (see the [existing-server guide](/docs/servers/add-existing-server))

## Common issues

- **No credential listed for a cloud provider:** [add a credential](/docs/credentials/add-credential) for that provider in your environment first

## What to do next

- After cloud provision: [check server provision logs](/docs/servers/check-server-provision-logs)
- For servers Devopness provisioned, manage start, stop, restart, and remove in Devopness instead of the cloud provider console. See [Manage provisioned servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness)
- After any server is connected: [add an application](/docs/applications/add-application), then [deploy](/docs/applications/deploy-application)
- To inspect hosts in your environment: [list servers](/docs/servers/list-servers)
