---
title: Check Server Provision Logs
links:
  overview:
  quickstart:
  previous: servers/add-server
  next: servers/ssh-into-server
  guides:
  related:
  featured:
required_permissions:
  - server:read
---

Check the logs of the actions that set up a server. Use them to follow the setup or to see why it failed.

## Goal

See the progress of a server's setup, or find out why the setup failed.

## Prerequisites

- Permission to view servers in the environment (`server:read`)

## What you need

- A server you added to the environment

## Steps

1. In Devopness, open your project and select your environment
1. On the `Servers` card, click `View`
1. Click `ACTIONS` to see the actions for the servers in your environment
1. Find the setup action you want to check, and click its ID in the `ACTION` column to open the action details
1. For each step, click `LOGS` to see its output

## Setup actions

A new server that Devopness creates runs three setup actions, in this order:

1. `Provision` (`server:provision`): creates the server at your cloud provider
1. `Wait Connectivity` (`server:check-provisioned`): waits for your cloud provider to finish starting the server and setting up its network connection. Devopness keeps trying until it can connect to the server over SSH
1. `Configure` (`server:configure`): sets up the server

An [existing server](/docs/servers/add-existing-server) you connected runs only `Configure`, after you run the connect command on the server.

Each action can have one of these statuses: `Queued`, `Pending`, `In progress`, `Completed` or `Failed`.

## Using Devopness MCP

Use `devopness_get_action_details` to follow a setup action and `devopness_get_action_step_logs` to read the logs of one step.

## Verify

You're done when you can see the output of the step you opened. The server's setup is finished when `Configure` shows `Completed` and the server's status is `running`.

## Common issues

- **A setup action shows `Failed`:** open its logs to see which step failed and why
