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

Pick how you want to put a server in this environment: provision a new VM on a cloud provider, or connect a machine you already control.

## Goal

Choose the right add-server flow before you open provider-specific forms.

## Prerequisites

- You are in the correct project and environment
- Permission to create servers in this environment (`server:create`)

## What you need

Answer one question: **who creates the machine?**

### Provision on a cloud provider

Devopness creates the server in your cloud account using a credential in this environment.

Use this when you want a new VM sized for this environment and managed from Devopness.

After provisioning, start, stop, restart, and remove that server through Devopness, not only in the provider console. See [Manage provisioned servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness).

| Provider                    | Guide                                                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Amazon Web Services (AWS)   | [Add an AWS server](/docs/servers/add-aws-server)                                                                                                                                                      |
| Microsoft Azure             | [Add an Azure server](/docs/servers/add-azure-server)                                                                                                                                                  |
| DigitalOcean                | [Add a DigitalOcean server](/docs/servers/add-digitalocean-server)                                                                                                                                     |
| Google Cloud Platform (GCP) | [Add a GCP server](/docs/servers/add-gcp-server)                                                                                                                                                       |
| Hetzner                     | [Add a Hetzner credential](/docs/credentials/add-hetzner-credential), then choose `Hetzner` as cloud provider on **ADD SERVER** (same flow as the other provider guides after you select the provider) |

You need a matching [cloud provider credential](/docs/credentials/add-credential) before provisioning.
Each provider guide links to the credential page when you still need one.

### Connect an existing server (VPS / self-hosted)

Devopness connects to a server that already has a public IP and allows SSH.

Use this when the machine lives outside Devopness provisioning, or you rent a VPS from any host.

- [Add an existing server](/docs/servers/add-existing-server)

That guide warns that connecting a server already used in production can replace its existing configuration during setup.
Read it before you point Devopness at a live machine.

## Using Devopness MCP

Try these prompts in Devopness MCP:

- "List servers in the Production environment and tell me which are connected."
- "In project `acme-platform`, Staging environment, create a cloud server on AWS using credential `acme-aws-staging`."

## Verify

You picked the right path when:

- **Cloud:** you opened the guide for the provider that hosts the VM, and a credential for that provider exists in this environment
- **Existing:** you have the public IP, SSH port, and root access ready for the connect command in the existing-server guide

## Common issues

- **No credential listed for a cloud provider:** [add a credential](/docs/credentials/add-credential) for that provider in this environment first
- **Unsure between cloud and existing:** provision on cloud when Devopness should create the VM; use existing when the machine is already running elsewhere

## What to do next

- After cloud provision: [check server provision logs](/docs/servers/check-server-provision-logs)
- After any server is connected: [add an application](/docs/applications/add-application), then [deploy](/docs/applications/deploy-application)
- To inspect hosts in the environment: [list servers](/docs/servers/list-servers)
