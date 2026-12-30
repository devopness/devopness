---
title: Start a Server
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

Start a stopped server at your cloud provider. Your apps and other resources on the server can run again.

Start works only for servers Devopness created. To start an [existing server](/docs/servers/add-existing-server) you connected, start it where you rent it.

## Goal

Turn a stopped server back on, so your apps, databases, background workers and scheduled jobs can run on it again.

## What you need

- A server Devopness created that is currently stopped

:::warning

If the server has no static public IP address, that address can change when it starts. See [Stop a Server](/docs/servers/stop-server) for what to do.

:::

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click the name of the server you want to start
1. Click `MORE ACTIONS` and choose `Start`
1. Wait for the `server:start` action to finish

## Using Devopness MCP

Try this example in Devopness MCP:

- "Start server `api-01` in the Staging environment of project `acme-platform`."

The Devopness MCP tool for this action is `devopness_start_server`.

## Verify

You're done when the `server:start` action is complete and [Get Status](/docs/servers/get-server-status) shows the server as `running`.

## Common issues

- **Start fails with `Could not find instance`:** someone may have deleted the server at your cloud provider. See [what to do if the server was deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider)
- **Deploys fail after you start the server:** the server's public IP address may have changed. Compare the IP address in Devopness with the one at your cloud provider. If they're different, edit the server in Devopness and update its `IP Address`
