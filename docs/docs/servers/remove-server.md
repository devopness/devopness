---
title: Remove a Server
links:
  overview:
  quickstart:
  previous: servers/add-server
  next: servers/list-servers
  guides:
  related:
    - servers/remove-selfhosted-server
    - servers/delete-cloudprovider-server
  featured:
required_permissions:
  - server:delete
---

Remove a server when you no longer want to manage it in Devopness. What happens to the server depends on whether Devopness created it or you connected a server you already had.

## Goal

Stop managing a server in Devopness. Devopness removes the server from your environment and unlinks it from your other resources. If Devopness created the server, it also deletes the server at your cloud provider.

## Prerequisites

- Permission to delete servers in the environment that contains the server (`server:delete`)

If Devopness created the server, its status in Devopness must be `stopped` or `failed`. If it's running, [stop the server](/docs/servers/stop-server) first. You can remove an existing server you connected in any status.

## What you need

Choose the guide that matches how you added the server. To check, look at the **Cloud Provider** field on the [server's page](/docs/servers/view-server).

| How you added the server                                                                | What removal does                                                                   | Guide                                                                                 |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Devopness created the server on AWS, Azure, GCP, DigitalOcean or Hetzner                | Removes the server from Devopness and permanently deletes it at your cloud provider | [Delete a Server provisioned by Devopness](/docs/servers/delete-cloudprovider-server) |
| You connected your own server as `VPS/Self Hosted`, such as a VPS from another provider | Removes the server from Devopness only. The server and its data stay where they are | [Remove a Self Hosted Server](/docs/servers/remove-selfhosted-server)                 |

:::warning

Deleting a server that Devopness created can't be undone. What happens to its data depends on your cloud provider:

- **AWS, Azure and GCP:** Devopness keeps the server's disks by default, and your provider may keep charging for them. If you choose to delete them, the data is lost
- **DigitalOcean:** the data is deleted with the server

Back up any data you need before you remove the server. If you plan to keep using a `VPS/Self Hosted` server, read its removal guide first, because removing the server can change which connections it allows, including SSH.

:::

If you only need to pause a server Devopness created, [stop the server](/docs/servers/stop-server) instead. A stopped server stays in Devopness and you can [start it](/docs/servers/start-server) again later.

## Using Devopness MCP

Read the guide for your server first. Then try these examples in Devopness MCP:

- "Show me which cloud provider server `api-01` uses in the Staging environment of project `acme-platform`."
- "Delete server `api-01` in the Staging environment of project `acme-platform`."
- "Remove server `vps-01` from the Development environment of project `acme-platform`."

An AI agent can use `devopness_get_server` to check the provider and `devopness_delete_server` to remove either kind of server.

## Verify

You're done when the server no longer appears in your [server list](/docs/servers/list-servers). If Devopness created the server, also confirm that your cloud provider's console no longer shows the server.

## After you remove

- Applications and services that were linked to the server stay in your environment, but they're no longer linked to that server
- Virtual hosts named after the server's IP address are removed

## Common issues

- **You can't remove a server Devopness created because it's running:** [stop the server](/docs/servers/stop-server) first
- **The server still appears in Devopness after someone deleted it at your cloud provider:** follow [the steps for a server deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider)
- **You already deleted a `VPS/Self Hosted` server at your provider:** remove it from Devopness with [Remove a Self Hosted Server](/docs/servers/remove-selfhosted-server)

## What to do next

- [Add a server](/docs/servers/add-server) if you need a replacement
- [List your servers](/docs/servers/list-servers) to see the servers that remain in your environment
