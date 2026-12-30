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

Get Status works only for servers Devopness created. Devopness can't check the status of an [existing server](/docs/servers/add-existing-server) you connected.

## Goal

Find out the current status of a server at your cloud provider.

## What you need

- A server Devopness created in the environment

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

An AI agent can get the current status like this:

1. Call `devopness_get_server_status` to start the action. It returns an action summary, not the server's status
1. Use `devopness_get_action_details` to wait until the action finishes
1. Call `devopness_get_server` to read the server's status
1. If the action failed, read the logs with `devopness_get_action_step_logs`. See [Using the API](#using-the-api) for the message that shows a server may be missing

## Using the API

- [`getServer`](https://www.devopness.com/docs/api/servers/getServer/) returns the status stored in Devopness. It doesn't ask your cloud provider
- [`getStatusServer`](https://www.devopness.com/docs/api/servers/getStatusServer/) starts an action that asks your cloud provider for the status. Use [`getAction`](https://www.devopness.com/docs/api/actions/getAction/) to wait for the action to finish, then call [`getServer`](https://www.devopness.com/docs/api/servers/getServer/) to read the updated status
- Devopness has no status or field that says a server no longer exists at your cloud provider. To check, start Get Status and wait for the action to finish. If it fails, read the action logs with [`getActionLog`](https://www.devopness.com/docs/api/actions---logs/getActionLog/). If the logs contain `Could not find instance on <provider code>:`, the server may no longer exist. The provider codes are `AWS-EC2`, `AZURE-RM`, `DIGITALOCEAN-DROPLET`, `GCP-GCE` and `HETZNER-HCLOUD`. On Azure, other errors can show the same message. Confirm in your cloud provider's console

## Verify

You're done when the `server:get-status` action is complete and its logs show the server's status.

## How the status is updated

The status in your [server list](/docs/servers/list-servers) isn't updated live. It changes only when an action updates it:

- A successful Get Status updates it to the status at your cloud provider
- Start, Stop, Restart and the setup actions (Provision, Wait Connectivity and Configure) also update it
- A failed Get Status doesn't change it

If someone stops the server in your cloud provider's console, Devopness keeps showing it as running until one of these actions runs.

## Common issues

- **Get Status fails with `Could not find instance`:** Devopness can't find the server at your cloud provider. Someone may have deleted it in the provider's console while it still exists in Devopness. The status in Devopness doesn't change, so the server can still show as running. See [what to do if the server was deleted at your cloud provider](/docs/servers/delete-cloudprovider-server#if-the-server-was-deleted-at-your-cloud-provider)
