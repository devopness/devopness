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

A **server** is where your apps, databases and background jobs run. Devopness sets it up for you, and you manage it from the web app, the API or an AI agent.

Examples: an EC2 instance on AWS, a Droplet on DigitalOcean, or a VPS you already rent from another provider.

## Think of it like this

- **Environment:** a separate setup inside a project, such as Development or Production, with its own servers and applications
- **Server:** where your code runs inside an environment. Devopness deploys your apps to it and applies your settings
- **Application:** the code Devopness builds and deploys to a server
- **Credential:** the access Devopness uses to create servers in your cloud account or read your Git repositories

## About

- Each server belongs to one environment
- Devopness can create a new server in your cloud account, or connect a server you already have (`VPS/Self Hosted`)
- To create a new server, you need a [cloud provider credential](/docs/credentials/add-credential) in the same environment
- You can run applications, services such as databases, daemons (background workers) and cron jobs (scheduled jobs) on a server, and point domains to it with virtual hosts

## Who this is for

- Developers and founders who run apps on their own servers
- Teams that keep separate servers for each environment
- Teams that manage servers through the API or an AI agent

## Why this exists

Setting up a server by hand takes time and DevOps knowledge.
Devopness creates or connects the server, sets it up, and lets you manage it in one place.

## Relationship to other concepts

- **[Environments](/docs/environments)** keep servers apart, so a server in Production isn't shared with Development
- **[Applications](/docs/applications)** run on servers. On the first deploy, Devopness links a server automatically when one is needed
- **[Credentials](/docs/credentials)** let Devopness create servers on AWS, Azure, GCP, DigitalOcean or Hetzner
- **[Pipelines](/docs/pipelines)** are the steps Devopness runs to deploy to a server or change it

## Practical example

A team runs `Production` on three AWS servers: two for their app and a smaller one for background jobs.
They add an AWS credential, create each server in Devopness, and deploy `acme/api` and `acme/worker`. When they need a terminal on a server, they [connect with SSH](/docs/servers/ssh-into-server).

For `Development`, they [connect an existing VPS](/docs/servers/add-existing-server) instead of creating a new server.

## First path in this section

1. Add a [credential](/docs/credentials/add-credential) for your cloud provider, if Devopness will create the server
2. [Add a server](/docs/servers/add-server): create a new one or connect one you already have
3. [List servers](/docs/servers/list-servers) to see the servers in your environment and their IP addresses
4. [Add an application](/docs/applications/add-application) and [deploy it](/docs/applications/deploy-application)

## Manage provisioned servers in Devopness

A provisioned server is one Devopness created in your cloud account. Start, stop, restart and delete it in Devopness, not in your cloud provider's console.

The status Devopness shows for a server isn't updated live. It changes when you run actions such as [Get Status](/docs/servers/get-server-status), Start or Stop, so Devopness doesn't find out right away about changes made in the provider's console.

For example, if someone stops the server in the provider's console, Devopness keeps showing it as running until you run Get Status. If someone deletes the server there, Devopness can still show it and offer actions like Stop. Those actions can then fail with `Could not find instance`. See [what to do if the server was deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider).

You can still look at the server in your provider's console. The guides for [AWS](/docs/servers/add-aws-server), [Azure](/docs/servers/add-azure-server), [GCP](/docs/servers/add-gcp-server) and [DigitalOcean](/docs/servers/add-digitalocean-server) show where to find it.

When you no longer need a server, [delete it in Devopness](/docs/servers/delete-cloudprovider-server).

### Server size

Devopness currently has no option to change the size of a server after you create it. If you need this, let us know on [Discord](https://devopness.com/discord/).

If you change the size in your cloud provider's console, Devopness keeps showing the size you chose when you created the server. On AWS and GCP, the server's public IP address can also change. If it changes, Devopness keeps the old IP address. See [Stop a Server](/docs/servers/stop-server) for what to do when the IP address changes.

### Existing servers

If you connected a server you already had (`VPS/Self Hosted`), manage it differently:

- Start, stop, restart and delete the server where you rent it, or with your own access to it
- Keep using Devopness for the applications, databases and other resources you set up on the server
- Devopness can't start, stop or restart these servers, and it can't check their status
- To remove one from Devopness, see [Remove a Self Hosted Server](/docs/servers/remove-selfhosted-server)

### Find Devopness servers in your cloud console

When Devopness creates a server, it adds these tags to it. Some providers call them labels.

- `managed_by`: shows that Devopness manages the server
- `devopness_project_id`: the ID of the project
- `devopness_environment_id`: the ID of the environment
- `devopness_resource_id`: the ID of the server

| Provider     | Where to look             | What you'll see         | What gets tagged                                                |
| ------------ | ------------------------- | ----------------------- | --------------------------------------------------------------- |
| AWS          | Tags                      | `managed_by: Devopness` | Server and security group                                       |
| Azure        | Tags                      | `managed_by: Devopness` | Server, public IP address, security group and network interface |
| DigitalOcean | Tags                      | `managed_by_Devopness`  | Server only                                                     |
| GCP          | Labels (not network tags) | `managed_by: devopness` | Server only                                                     |
| Hetzner      | Labels                    | `managed_by: Devopness` | Server and firewall                                             |

- On AWS, the security group has `devopness_server_id` instead of `devopness_resource_id`
- On DigitalOcean, each tag joins the name and value with an underscore, such as `devopness_project_id_<id>`

If you use the API or an AI agent, you can use these IDs to match a server at your cloud provider to its project, environment and server in Devopness.

Leave these tags in place. Changing or removing them doesn't break anything, but they show that Devopness manages the server.

:::warning

On GCP, don't remove the network tag named after the server. The firewall rule that allows SSH uses that tag, so removing it can stop Devopness from connecting to the server.

:::

Older servers may have different tags or none of these. Devopness started adding the ID tags around October 2023 and `managed_by` around August 2024, and it doesn't go back to add them to older servers.

## Start here

- [Add a server](/docs/servers/add-server)
- [List servers](/docs/servers/list-servers)
- [View a server](/docs/servers/view-server)
