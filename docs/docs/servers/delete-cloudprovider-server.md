---
title: Delete a Server provisioned by Devopness
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
required_permissions:
  - server:delete
---

Delete a server that Devopness created in your cloud account. Devopness removes it from your environment and deletes it at your cloud provider.

## Goal

Permanently delete a server you no longer need, both in Devopness and at your cloud provider.

:::danger

Deleting a server can't be undone. What happens to its data depends on your cloud provider:

- **AWS, Azure and GCP:** Devopness keeps the server's disks by default. If you choose to delete them, the data is lost
- **DigitalOcean:** the data is deleted with the server

Back up anything you need first.

:::

Delete the server here, not in your cloud provider's console. See [Manage servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness) to learn why.

## Prerequisites

- Permission to delete servers in the environment (`server:delete`)
- The server's status in Devopness is `stopped` or `failed`. If it's running, [stop the server](/docs/servers/stop-server) first

## What you need

- A decision on whether to keep or delete the server's disks, if your cloud provider offers that choice

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click the name of the server you want to delete
1. Click `REMOVE`
1. Follow the prompts. If Devopness asks about the server's disks, choose whether to keep or delete them
1. Click `REMOVE`
1. Wait for the `server:remove` action to finish

## Using Devopness MCP

Try this example in Devopness MCP:

- "Delete server `api-01` in the Staging environment of project `acme-platform`."

The Devopness MCP tool for this action is `devopness_delete_server`. The same rules as in [Using the API](#using-the-api) apply.

## Using the API

- [`deleteServer`](https://www.devopness.com/docs/api/servers/deleteServer/) is the only operation that removes a server. To delete the server's disks too, set the `destroy_server_disks` query parameter to `true`
- For a server Devopness created, [`deleteServer`](https://www.devopness.com/docs/api/servers/deleteServer/) returns `403` unless the stored status is `stopped` or `failed`
- After the removal is complete, [`getServer`](https://www.devopness.com/docs/api/servers/getServer/) returns `404`
- If the server was deleted at your cloud provider, use the same operation. Call [`stopServer`](https://www.devopness.com/docs/api/servers/stopServer/) once if the status is `running`, then [`deleteServer`](https://www.devopness.com/docs/api/servers/deleteServer/) once. Don't retry automatically if either fails

## Verify

You're done when the `server:remove` action is complete and the server no longer appears in your [server list](/docs/servers/list-servers).

## After you delete

- Devopness deletes the server and the cloud resources it created for the server, such as the security group or firewall
- On AWS, Azure and GCP, the disks stay in your cloud account if you kept them, and your provider may keep charging for them
- Networks and subnets stay in Devopness and at your cloud provider
- Applications and services that were linked to the server stay in your environment, but they're no longer linked to that server
- Virtual hosts named after the server's IP address are removed

## If the server was deleted at your cloud provider

The server can still appear in Devopness. Applications and services stay linked to it, and actions that need the server, such as deploys, can fail.

To remove it from Devopness:

1. [Stop the server](/docs/servers/stop-server) once. Skip this step if its status is already `stopped` or `failed`
1. If Stop completes or you skipped it, delete the server once, with the steps above
1. If Stop or the deletion fails, don't repeat it. Ask for help on [GitHub Discussions](https://github.com/devopness/devopness/discussions/categories/help) or [Discord](https://devopness.com/discord/). Don't post passwords or private keys

If the server was deleted at your cloud provider, some cloud resources can stay in your account:

| Provider     | What can stay behind                                          |
| ------------ | ------------------------------------------------------------- |
| AWS          | Security group and disk                                       |
| Azure        | Public IP address, disk, network interface and security group |
| GCP          | Firewall rule and disk                                        |
| DigitalOcean | Firewall                                                      |
| Hetzner      | Firewall and SSH key                                          |

Your cloud provider may keep charging you for disks, and for the public IP address on Azure. After the server is removed from Devopness, check your provider's console for resources that stayed behind, and delete the ones you don't need.

## Common issues

- **You can't delete the server because it isn't stopped:** [stop the server](/docs/servers/stop-server) first. If you can't stop it because it was deleted at your cloud provider, follow [the steps above](#if-the-server-was-deleted-at-your-cloud-provider). If Stop fails for another reason, read the [action logs](/docs/actions/view-action) to see why
- **The `server:remove` action fails:** read the [action logs](/docs/actions/view-action) to see which step failed. If the server was deleted at your cloud provider, ask for help instead of repeating the deletion
