---
title: Add a Server to Hetzner
pagination_prev: servers/add-server
pagination_next: servers/check-server-provision-logs
required_permissions:
  - server:create
---

Devopness allows you to provision a server on Hetzner Cloud and manage it through Devopness.

> If you don't have a Hetzner credential, please follow the guide [/docs/credentials/add-hetzner-credential]

1. On Devopness, navigate to a project then select an environment
1. If there's no other server in the selected environment, just click `ADD SERVER`
1. If a list of resource cards is displayed, find the `Servers` card and click `View` on it
1. On the upper-right corner of the list click `ADD SERVER`
1. Choose `Hetzner` as cloud provider
1. Select a `Credential`
   > If no credential is listed or you want to use a different one, click `Create a new credential` and follow the guide [/docs/credentials/add-credential]
1. Follow the prompts to complete the configuration of the new `Server`
1. Review server information and settings. If everything is correct, click `CONFIRM`
   > Use the `PREVIOUS` button if you need to modify any server details
1. Wait for the `server:provision` action to be completed
1. After the server is successfully provisioned it will be visible on the Hetzner Console
1. If you want to access the server on the Hetzner Console:
   - Log in to [Hetzner Console](https://console.hetzner.com/projects)
   - Select the project associated with your Hetzner API token
   - In the left navigation panel, click `Servers`
   - A server instance will be listed, with the name of the new `Server` you provisioned on Devopness
