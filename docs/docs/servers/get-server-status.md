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

For a server provisioned by Devopness, Get Status asks the cloud provider for the server's current state. Use it when you suspect something changed outside Devopness, such as someone stopping or deleting the VM in the provider console. When the action completes, check the action logs for the reported status.

1. On Devopness, navigate to a project then select an environment
1. Find the `Servers` card
1. Click the `View` in the `Servers` card to see a list of existing `Servers`
1. In the list of servers, find the server you want to inspect and click the `NAME` of the server
1. On the upper-right corner of the server details view click `GET STATUS`
1. Wait for the `server:get-status` action to be completed
1. Check the action logs to see the server's current status

## Using Devopness MCP

Try these prompts in Devopness MCP:

- "Get the status of server `api-01` in the Production environment."

## Verify

You're done when the `server:get-status` action completes and the action logs show the server's current status.

## Common issues

- **Action fails with `Could not find instance`:** the VM may have been deleted in the cloud provider console while the server still exists in Devopness.
