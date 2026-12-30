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

This deletes all data on the server at your cloud provider.

:::

Delete the server here, not in your cloud provider's console. See [Manage servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness) to learn why.

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click the name of the server you want to delete
1. Click `REMOVE`
1. Follow the prompts, then click `REMOVE`
1. Wait for the `server:remove` action to finish

## Using Devopness MCP

Try this example in Devopness MCP:

- "Delete server `api-01` in the Staging environment of project `acme-platform`."

## Verify

You're done when the `server:remove` action is complete.

## Common issues

- **The `server:remove` action fails:** the server may not be stopped. [Stop the server](/docs/servers/stop-server) and try again.
