---
title: Get a Server’s Status
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

Check whether a server Devopness created is running or stopped. Devopness asks your cloud provider for the server's current status. Use it to confirm that a server started or stopped, or when you think someone changed it in your provider's console.

## Goal

Find out the current status of a server at your cloud provider.

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click the name of the server
1. Click `GET STATUS`
1. Wait for the `server:get-status` action to finish
1. Open the action logs to see the server's status

## Using Devopness MCP

Try this example in Devopness MCP:

- "Get the status of server `api-01` in the Production environment of project `acme-platform`."

## Verify

You're done when the `server:get-status` action is complete and its logs show the server's status.

## Common issues

- **An action fails with `Could not find instance`:** Devopness can't find the server at your cloud provider. Someone may have deleted it in the provider's console while it still exists in Devopness. See [Manage servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness).
