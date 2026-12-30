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

Stop works only for servers Devopness created. To stop an [existing server](/docs/servers/add-existing-server) you connected, stop it where you rent it.

## Goal

Turn off a server without deleting it, so you can start it again later.

## What you need

- A server Devopness created that is currently running

:::note

Applications and daemons on the server stop working while the server is stopped.

:::

:::warning

On AWS and GCP, the server's public IP address can change the next time you start it. Devopness keeps showing the old IP address. If the address changes, update it in Devopness with the `updateServer` operation (`PUT /servers/{server_id}`) of the [Devopness API](/docs/api), and update every domain that points to the old address.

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

The Devopness MCP tool for this action is `devopness_stop_server`.

## Verify

You're done when the `server:stop` action is complete and [Get Status](/docs/servers/get-server-status) shows the server as stopped.

## Common issues

- **Stop fails with `Could not find instance`:** Devopness can't find the server at your cloud provider. Someone may have deleted the server in the provider's console. See [what to do if the server was deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider)
- **Stop fails even though your cloud provider credential is valid:** a valid credential doesn't mean the server still exists. If the server was deleted at your cloud provider, Stop can fail. Check the server in your provider's console. If it's gone, see [what to do if the server was deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider)
