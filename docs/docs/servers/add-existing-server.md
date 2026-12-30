---
title: Add an Existing Server
intro: If you have servers provisioned outside of your desired environment on Devopness, you can still connect them to your Devopness account and take the most of the Devopness infrastructure management features.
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

## Goal

Connect a server you already have to Devopness so it can configure the server for your environment.

## Prerequisites

- Permission to create servers in the environment (`server:create`)

## What you need

- The server's public IP address and SSH port
- `root` access on the server to run the connect command

## Steps

1. On Devopness, navigate to a project then select an environment
1. If there's no other server in the selected environment, just click `Add Server`
1. If a list of resource cards is displayed, find the `Servers` card
1. Click `View` in the `Servers` card to see a list of existing `Servers`
1. On the upper-right corner of the list click `ADD SERVER`
1. On the `Cloud Provider` drop-down menu choose `VPS/Self Hosted`
1. Provide the `Public IP address` of your existing server
1. Enter the `SSH Port` to be used to connect to the server

   :::note

   During setup, Devopness creates a `devopness` user on the server and updates common software packages. These changes can affect what's already running, so we don't recommend connecting a server that's used in production.

   :::

1. Click `NEXT`
1. Follow the prompts to complete the configuration of the new `Server`
1. Click `CONFIRM`
   - If you see a message saying `Error establishing a SSH connection to server`, please verify if the IP address and SSH port used are correct and if external SSH connections are allowed on this server
1. After the `Server` is added you will be redirected to the `Connect` page
1. Find the `Command to connect` field and click `Copy to clipboard`
1. Log into your server as the `root` user
1. Paste the command that has been copied to the clipboard and run it
1. A message will be displayed in the terminal window when the server connect command is successfully completed
1. On Devopness, once the server is displayed as `Connected`, it's been added to the selected environment

## Using Devopness MCP

Try this example in Devopness MCP:

- "Add existing server at `203.0.113.10` to the Development environment of project `acme-platform`."

## Verify

You're done when the server shows as connected and `Configure` shows `Completed` in the [server logs](/docs/servers/check-server-provision-logs).

## Common issues

- **`Error establishing a SSH connection to server`:** check the IP address and SSH port, and make sure the server allows SSH connections from outside
