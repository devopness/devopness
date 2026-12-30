---
title: Start a Server
intro: A stopped server can be started to enable creating and running server resources such as applications and cron jobs. Start a stopped server to enable your users to connect to its linked resources.
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

On AWS and GCP, the server's public IP address can change when it starts. See [Stop a Server](/docs/servers/stop-server) for what to do.

## Goal

Start a stopped server Devopness created so applications and daemons on it can run again.

## What you need

- A server Devopness created that is currently stopped

## Steps

1. On Devopness, navigate to a project then select an environment
1. Find the `Servers` card
1. Click the `View` in the `Servers` card to see a list of existing `Servers`
1. In the list of servers, find the server you want to start and click the `NAME` of the server
1. On the upper-right corner of the server details view click `MORE ACTIONS`
1. Use the drop-down menu to choose `Start`
1. Wait for the `server:start` action to be completed

## Using Devopness MCP

Try this example in Devopness MCP:

- "Start server `api-01` in the Staging environment of project `acme-platform`."

The Devopness MCP tool for this action is `devopness_start_server`.

## Verify

You're done when the `server:start` action is complete and [Get Status](/docs/servers/get-server-status) shows the server as `running`.

## Common issues

- **Start fails with `Could not find instance`:** someone may have deleted the server at your cloud provider. See [what to do if the server was deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider)
