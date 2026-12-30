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

Remove a Devopness-provisioned server from your environment and delete its VM and data on the cloud provider through Devopness.

:::danger

This action will delete all server data on the cloud provider

:::

Delete this server in Devopness, not in the cloud provider console. See [Manage provisioned servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness) to learn why.

1. On Devopness, navigate to a project then select an environment
1. Find the `Servers` card
1. Click the `View` in the `Servers` card, to see a list of existing `Servers`
1. In the list of servers, find the server you want to delete and click the `NAME` of the server
1. On the upper-right corner of the server details view, click `REMOVE`
1. Follow the prompts then click `REMOVE`
1. Wait for the `server:remove` action to be completed
   > If this action fails, maybe your server status is different from "stopped", if this is the case follow the guide [/docs/servers/stop-server]
1. Follow the guide [/docs/servers/get-server-status]
   > The server status will be "deleted"

## Using Devopness MCP

Try these prompts in Devopness MCP:

- "Remove the server `api-01` from the Production environment."

## Verify

You're done when the `server:remove` action completes and Get Status reports the server status as `"deleted"`.
