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

1. On Devopness, navigate to a project then select an environment
1. Find the `Servers` card
1. Click the `View` in the `Servers` card to see a list of existing `Servers`
1. In the list of servers, find the server you want to start and click the `NAME` of the server
1. On the upper-right corner of the server details view click `MORE ACTIONS`
1. Use the drop-down menu to choose `Start`
1. Wait for the `server:start` action to be completed
1. Follow the guide [/docs/servers/get-server-status]
   > The server status will be "running"
