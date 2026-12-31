---
title: View a Server
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
    - servers/get-server-status
    - servers/restart-server
    - servers/start-server
    - servers/stop-server
  featured:
required_permissions:
  - server:read
---

Open a server to see its settings, status, connection details and everything linked to it. Devopness shows these details for servers it created and for existing servers you connected.

## Goal

See the settings Devopness saved for a server, its connection details and the applications, services and other resources linked to it. Devopness shows all of this in one place, where you can also manage the server.

## Prerequisites

- Permission to view servers in the environment that contains the server (`server:read`)

## What you see

### Server details

The **Details** tab shows the information Devopness stores about the server:

| Field                                      | What it shows                                                                                                            |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| **Name**                                   | The server's name                                                                                                        |
| **Cloud Provider**                         | The provider, such as AWS, DigitalOcean or Hetzner, or `VPS/Self Hosted` for an existing server you connected            |
| **Region**                                 | The location of a server that Devopness created                                                                          |
| **IP**                                     | The server's IP address. Copy it to [connect with SSH](/docs/servers/ssh-into-server) or to point a domain to the server |
| **SSH Port**                               | The port used for SSH connections. SSH lets you open a terminal on the server                                            |
| **Subnet**                                 | The part of your cloud network that contains the server                                                                  |
| **Credential**                             | The credential Devopness uses for your cloud provider account                                                            |
| **Instance Type**, **Spec**, **Disk Size** | The server size, its processors and memory, and its disk space                                                           |
| **Operating System**                       | The Linux version, with a note about how long that version is supported                                                  |
| **Max Parallel Actions**                   | How many actions Devopness can run on the server at the same time                                                        |
| **Status**                                 | The last status saved in Devopness, such as `running` or `stopped`                                                       |
| **Last Action Status**                     | The result of the latest action on the server. Click it to open the [action logs](/docs/actions/view-action)             |

The same tab also shows when the server was added, when its information last changed, and who added it.

### Linked resources

The other tabs list the resources linked to the server:

- **Applications:** the applications linked to the server
- **Virtual Hosts:** the domains and IP addresses that send visitors to the server
- **SSL Certificates:** the certificates that enable HTTPS
- **Daemons** and **Cron Jobs:** background workers and scheduled jobs
- **Services:** software such as databases and web servers
- **Network Rules:** the rules that control which connections can reach the server
- **SSH Keys:** the keys that let people connect to the server with SSH
- **Variables:** settings that Devopness uses for the server

## Steps

1. In Devopness, open your project and select the environment that contains the server
2. Click **Servers** in the sidebar
3. Click the name of the server you want to view

## Using Devopness MCP

Try these examples in Devopness MCP:

- "Show me the details of server `api-01` in the Production environment of project `acme-platform`."
- "What is the IP address of server `vps-01` in the Development environment of project `acme-platform`?"

An AI agent can use `devopness_list_servers` to find the server and `devopness_get_server` to read its details.

## Verify

You're done when the **Details** tab shows the name, provider, IP address and status of the server you chose. The other tabs list the applications, services and other resources linked to that server.

## Manage the server from its page

The actions on a server's page depend on how you added the server:

- **Servers Devopness created**, such as an AWS EC2 instance or a DigitalOcean Droplet: click **GET STATUS** to update the status from your cloud provider. Other actions are in **MORE ACTIONS**, where you can [start](/docs/servers/start-server), [stop](/docs/servers/stop-server) or [restart](/docs/servers/restart-server) the server, replace the key Devopness uses to connect, or run a command
- **Existing servers you connected** (`VPS/Self Hosted`): you can replace the key Devopness uses to connect and run a command. Start, stop and restart the server at your provider

For either kind of server, click **EDIT** to change its IP address, SSH port or the number of actions that can run at the same time. Click **REMOVE** to [remove the server](/docs/servers/remove-server).

## Common issues

- **The server isn't in the list:** check that you selected the environment where you added the server. Each server belongs to only one environment
- **The status doesn't match your cloud provider:** Devopness doesn't update the status live. For a server Devopness created, click **GET STATUS**. See [Get a server's status](/docs/servers/get-server-status)
- **The IP address doesn't match your cloud provider:** AWS and GCP servers without a static public IP address can get a new one when they start again. See [Stop a Server](/docs/servers/stop-server) for what to do when the IP address changes
- **An existing server opens a page asking you to connect it:** Devopness hasn't finished setting up that server. If you haven't run the connection command yet, run it as described in [Add an existing server](/docs/servers/add-existing-server)

## What to do next

- [Deploy an application](/docs/applications/deploy-application) to the server
- [Add a service](/docs/services/add-service), such as a database
- [Connect to the server with SSH](/docs/servers/ssh-into-server)
- [Remove the server](/docs/servers/remove-server) when you no longer need it
