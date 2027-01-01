---
title: Add an SSL Certificate
links:
  overview:
  quickstart:
  previous: virtual-hosts/add-virtual-host
  next: ssl-certificates/list-ssl-certificates
  guides:
  related:
    - ssl-certificates/list-ssl-certificates
    - ssl-certificates/view-ssl-certificate
  featured:
required_permissions:
  - ssl-certificate:create
---

Add an SSL certificate to let visitors open your application over HTTPS, which encrypts the data sent between their browser and your server. Devopness gets a free certificate from Let's Encrypt and installs it for the virtual host you choose.

## Goal

Get a free SSL certificate that Devopness installs and renews for you, so visitors reach your application securely at your own domain, such as `https://app.example.com`.

## Prerequisites

- A [virtual host](/docs/virtual-hosts/add-virtual-host) for your domain, deployed to the server that runs your application
- A DNS record that points your domain to the [public IP address of that server](/docs/servers/find-server-ip-address). DNS tells browsers which server to use for a domain
- Permission to create SSL certificates in the environment that contains the virtual host (`ssl-certificate:create`)

When you deploy the certificate, Devopness checks that your domain points to the server. DNS changes can take a while to take effect.

## What you need

- **Virtual Host:** select the virtual host for your domain, such as `app.example.com`. Devopness gives the certificate the same name and links the two together
- **Certificate Authority:** **Let's Encrypt** is already selected. Let's Encrypt is a free service that issues SSL certificates

You don't need to provide a certificate file or a private key. Devopness installs the tools it needs on your server and gets the certificate for you.

Create a separate certificate for each virtual host you want to secure, for example one for `example.com` and one for `www.example.com`. Use virtual hosts with domain names. Devopness can't issue these certificates for virtual hosts that use a server IP address.

When you've selected the virtual host, click **CONFIRM**. You can also start from the virtual host's details page by clicking **+ ADD SSL CERTIFICATE**, which selects that virtual host for you.

## Using Devopness MCP

Try these examples in Devopness MCP:

- "In the Production environment of project `acme-platform`, create an SSL certificate for the virtual host `app.example.com`."
- "Deploy the SSL certificate for `app.example.com` to the server `acme-web-1` in the Production environment of project `acme-platform`."
- "Check whether the SSL certificate for `app.example.com` in the Production environment of project `acme-platform` is active, and show when it expires."

## After you save

In the [SSL certificates list](/docs/ssl-certificates/list-ssl-certificates), click **DEPLOY** on the certificate you created. Deploy the certificate to the same server as your virtual host. See [Run a pipeline](/docs/pipelines/run-pipeline) for help running the deploy.

When you deploy the certificate, Devopness checks your DNS, gets the certificate from Let's Encrypt, and installs it on the selected virtual host. Visitors who open `http://app.example.com` are then sent to `https://app.example.com`.

### Renewal

Let's Encrypt certificates expire, and Devopness renews them automatically. A scheduled job on your server checks for certificates that need renewal, renews them, and applies the renewed certificates. You can see the jobs linked to a certificate in its **Cron Jobs** tab.

## Verify

You're done when the certificate's **Details** tab shows **Status** as **Active** and your application opens at `https://app.example.com` without a browser security warning.

## Common issues

- **`Before issuing an SSL certificate the domain ... must be pointing to the IP address of this server`:** check your DNS records using the steps in [Add a virtual host](/docs/virtual-hosts/add-virtual-host). Recent DNS changes can take a while to take effect
- **`Cannot issue SSL certificate for a virtual host`:** the virtual host uses an IP address. Create a virtual host for your domain name and add the certificate to that virtual host
- **`Could NOT enable SSL Certificate`:** deploy the virtual host to the server, then deploy the certificate to the same server
- **`Could not validate certificate issuance` or `Could not issue SSL certificate`:** read the [action logs](/docs/actions/view-action). Make sure the server accepts incoming web traffic on ports 80 and 443 and can connect to Let's Encrypt

## What to do next

- Add another [virtual host](/docs/virtual-hosts/add-virtual-host) and SSL certificate for each additional domain
- [List your SSL certificates](/docs/ssl-certificates/list-ssl-certificates) to check their status
