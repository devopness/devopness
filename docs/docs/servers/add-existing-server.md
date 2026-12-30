---
title: Add an Existing Server
links:
  overview:
  quickstart:
  previous: servers/add-server
  next: servers/check-server-provision-logs
  guides:
  related:
  featured:
required_permissions:
  - server:create
---

Connect a server you already have, such as a VPS from another provider, to Devopness. Devopness sets up the server and adds it to your environment, so you can manage it there.

## Goal

Get your existing server set up and ready for your apps, databases, background workers and scheduled jobs.

## Prerequisites

- A project and an environment for the server
- Permission to create servers in that environment (`server:create`)

## What you need

- The server's public IP address
- The SSH port
- `root` access to the server, to run the connect command

:::warning

During setup, Devopness creates a `devopness` user on the server and updates common software packages. These changes can affect what's already running, so we don't recommend connecting a server that's used in production.

:::

## Steps

1. In Devopness, open your project and select your environment
1. If your environment has no servers yet, click `Add Server`. Otherwise, on the `Servers` card, click `View`, then click `ADD SERVER`
1. In `Cloud Provider`, choose `VPS/Self Hosted`
1. Enter the `Public IP address` and `SSH Port` of your server, then click `NEXT`
1. Follow the prompts and click `CONFIRM`
1. On the `Connect` page, find `Command to connect` and click `Copy to clipboard`
1. Log in to your server as the `root` user, then paste and run the command
1. Wait for the message in the terminal that says the connect command finished
1. In Devopness, check that the server shows as `Connected`. It's now added to your environment

## Using Devopness MCP

Adding an existing server isn't available in Devopness MCP. Use the steps above in the web app.

## After you save

Devopness adds the server and runs `Configure` after you run the connect command on the server.

## Verify

You're done when the `Configure` action (`server:configure`) shows `Completed` in the [server logs](/docs/servers/check-server-provision-logs) and the server's status is `running` in your [server list](/docs/servers/list-servers).

## Common issues

- **`Error establishing a SSH connection to server`:** check the IP address and SSH port, and make sure the server allows SSH connections from outside
- **Setup fails:** open the [server logs](/docs/servers/check-server-provision-logs) to see which step failed

## What to do next

- [Add an application](/docs/applications/add-application) and [deploy it](/docs/applications/deploy-application)
