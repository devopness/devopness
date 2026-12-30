---
title: Stop a Server
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

Stop a running server at your cloud provider. It stays off until you [start it again](/docs/servers/start-server).

## Goal

Turn off a server without deleting it, so you can start it again later.

:::note

Applications and daemons on the server stop working while the server is stopped.

:::

:::warning

The server's public IP address changes the next time you start it, unless it has a static IP address at your cloud provider. If the address changes, update every domain that points to the old one.

:::

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click the name of the server you want to stop
1. Click `MORE ACTIONS` and choose `Stop`
1. Wait for the `server:stop` action to finish

## Using Devopness MCP

Try this example in Devopness MCP:

- "Stop server `api-01` in the Staging environment of project `acme-platform`."

## Verify

You're done when the `server:stop` action is complete and [Get Status](/docs/servers/get-server-status) shows the server as stopped.

## Common issues

- **Stop fails with `Could not find instance`:** Devopness can't find the server at your cloud provider. Someone may have deleted the server in the provider's console. See [Manage servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness).
