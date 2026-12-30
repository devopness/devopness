---
title: Get a Server’s Status
intro: Sometimes you might want to check if a server is currently running. Get the server status to check if a server is currently running, stopped or deleted.
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

Get Status asks the cloud provider for the server's current state. Use it when you suspect something changed outside Devopness, such as stopping or deleting the VM in the provider console.

1. On Devopness, navigate to a project then select an environment
1. Find the `Servers` card
1. Click the `View` in the `Servers` card to see a list of existing `Servers`
1. In the list of servers, find the server you want to inspect and click the `NAME` of the server
1. On the upper-right corner of the server details view click `GET STATUS`
1. Wait for the `server:get-status` action to be completed
1. Check the action logs to see the server's current status

## Common issues

- **Action fails with a message that the instance could not be found:** the VM may have been deleted in the cloud provider console while the server still exists in Devopness. See [Manage provisioned servers in Devopness](/docs/servers#manage-provisioned-servers-in-devopness).
