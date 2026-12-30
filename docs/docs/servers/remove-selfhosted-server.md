---
title: Remove a Self Hosted Server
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

Remove an existing server (`VPS/Self Hosted`) that you connected to Devopness. Devopness removes the server from your environment, but the server itself and its data stay where they are.

## Goal

Remove an existing server from Devopness, without deleting the server or its data.

## What you need

- A server you connected as `VPS/Self Hosted` in your environment

:::note

Removing the server from Devopness doesn't delete the server or its data. The software Devopness installed, your applications and your data stay on the server.

:::

:::warning

When you remove the server, Devopness also tries to remove the firewall rules it added to the server. This can change which connections the server allows, including SSH. If you plan to keep using the server, make sure you have another way to access it, such as your provider's console.

:::

## Prerequisites

- Permission to delete servers in the environment (`server:delete`)

- If you also plan to delete the server where you rent it, back up or move any data you need first

You can remove an existing server whatever its status is. You don't need to stop it first.

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click the name of the server you want to remove
1. Click `REMOVE`
1. Follow the prompts and confirm

## Using Devopness MCP

Try this example in Devopness MCP:

- "Remove server `vps-01` from the Development environment of project `acme-platform`."

## Verify

You're done when the server no longer appears in your [server list](/docs/servers/list-servers).

## After you remove

- Applications and services that were linked to the server stay in your environment, but they're no longer linked to that server
- Virtual hosts named after the server's IP address are removed
- To delete the server itself, delete it where you rent it

## Common issues

- **You already deleted the server where you rent it:** Devopness keeps showing its last status, and actions such as deploys fail. Follow the steps above to remove it from Devopness
