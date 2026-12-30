---
title: Servers
links:
  overview:
  quickstart:
  previous:
  next: servers/add-server
  guides:
    - servers/check-server-provision-logs
    - servers/ssh-into-server
  related:
  featured:
---

A **server** is Linux compute in your environment. Devopness creates servers in your own cloud account or connects machines you already have, configures Linux, and lets you run applications, services, daemons, and cron jobs on them and manage them from the web app, API, or MCP.

Examples: an EC2 instance in AWS, a Droplet on DigitalOcean, or a VPS you already rent from another host.

## Think of it like this

- **Environment:** separate infrastructure inside a project (its own servers, applications, and credentials)
- **Server:** compute that lives in one environment and receives releases and configuration from Devopness
- **Application:** code Devopness builds and deploys; on first deploy, Devopness links a server automatically when one is needed
- **Credential:** access Devopness uses to provision cloud servers or pull from your git host

## About

- Servers belong to one environment only
- You can let Devopness provision a new server on a supported cloud provider, or connect a server you already manage (`VPS/Self Hosted`)
- Cloud provisioning needs a matching [cloud provider credential](/docs/credentials/add-credential) in the same environment
- After a server is connected, you use it for deploys, daemons, cron jobs, virtual hosts, and other environment actions that need a target machine

## Who this is for

- Developers who deploy to their own VMs or cloud instances
- Operators who provision infrastructure per environment
- Teams automating deploys through the API or MCP

## Why this exists

You need Linux servers to host applications, databases, background workers, and scheduled jobs in each environment.
Devopness provisions or connects those servers, configures them for you, and keeps them available for deploys, daemons, cron jobs, virtual hosts, and other actions you run through Devopness.

## Relationship to other concepts

- **[Environments](/docs/environments)** isolate servers: production servers are not shared with development unless you create them in both places
- **[Applications](/docs/applications)** deploy to servers; on first deploy, Devopness links a server automatically when one is needed
- **[Credentials](/docs/credentials)** let Devopness provision on AWS, Azure, GCP, DigitalOcean, or Hetzner, and clone from git hosts
- **[Pipelines](/docs/pipelines)** define the steps Devopness runs on the server during deploy and related operations

## Practical example

A team runs `Production` on three servers in AWS: two app nodes and one smaller server for background jobs.
They add an AWS credential, provision each server through Devopness, deploy `acme/api` and `acme/worker`, and use [SSH into server](/docs/servers/ssh-into-server) when they need a shell on a host.

For `Development`, they connect one existing VPS with [add an existing server](/docs/servers/add-existing-server) instead of provisioning new cloud VMs.

## First path in this section

1. Add a [credential](/docs/credentials/add-credential) for your cloud or git provider when you still need one
2. [Add a server](/docs/servers/add-server): provision on a cloud provider or connect an existing machine
3. [List servers](/docs/servers/list-servers) to see which servers are in your environment and their IP details
4. [Add an application](/docs/applications/add-application) and [deploy](/docs/applications/deploy-application)

## Manage provisioned servers in Devopness

When Devopness provisions a server on AWS, Azure, GCP, DigitalOcean, or Hetzner, manage that machine in Devopness: start, stop, restart, and remove it. Devopness checks the server's state with the cloud provider when a server action runs (for example [Get a Server's Status](/docs/servers/get-server-status)), so it does not immediately know about changes made in the provider console. If someone deletes the VM in the provider console, Devopness can still list the server and offer actions such as Stop, and the action then fails. You can still open the VM in your cloud provider console; the add-server guides for [AWS](/docs/servers/add-aws-server), [Azure](/docs/servers/add-azure-server), [GCP](/docs/servers/add-gcp-server), and [DigitalOcean](/docs/servers/add-digitalocean-server) describe how.

To retire a provisioned server, use [Delete a Server provisioned by Devopness](/docs/servers/delete-cloudprovider-server) in Devopness. Don't delete the VM in the cloud provider console and leave the server record in Devopness.

### Recognize provisioned servers in the cloud console

Devopness tags or labels the server VM when it provisions it:

- `managed_by`: marks the server as managed by Devopness
- `devopness_project_id`: project ID
- `devopness_environment_id`: environment ID
- `devopness_resource_id`: server ID

| Provider     | Where to look             | `managed_by`            |
| ------------ | ------------------------- | ----------------------- |
| AWS          | Tags                      | `managed_by: Devopness` |
| Azure        | Tags                      | same as AWS             |
| Hetzner      | Labels                    | same as AWS             |
| GCP          | Labels (not network tags) | `managed_by: devopness` |
| DigitalOcean | Tags                      | `managed_by_Devopness`  |

On DigitalOcean, tags join each key and value with an underscore, for example `devopness_project_id_<id>`.

## Start here

- [Add a server](/docs/servers/add-server)
- [List servers](/docs/servers/list-servers)
- [View a server](/docs/servers/view-server)
