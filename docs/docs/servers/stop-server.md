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

If the server has no static public IP address, as with AWS and GCP servers, your cloud provider can give it a new one when it starts again. If that happens, edit the server in Devopness and update its `IP Address`. You can also use the [`updateServer`](https://www.devopness.com/docs/api/servers/updateServer/) API operation. Then update any domains that point to the old address.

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
