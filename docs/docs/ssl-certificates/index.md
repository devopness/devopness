---
title: SSL Certificates
links:
  overview:
  quickstart:
  previous:
  next: ssl-certificates/add-ssl-certificate
  guides:
  related:
    - ssl-certificates/add-ssl-certificate
    - ssl-certificates/list-ssl-certificates
    - ssl-certificates/view-ssl-certificate
  featured:
---

An **SSL certificate** lets visitors open your application over HTTPS, which encrypts the data sent between their browser and your server. Devopness gets a free certificate from Let's Encrypt, installs it on your server and renews it automatically.

Use an SSL certificate for any public website or API that visitors reach through your own domain, such as `https://app.example.com`. HTTPS protects data such as passwords, form submissions and payment details.

## About

- Each SSL certificate belongs to one [virtual host](/docs/virtual-hosts). A virtual host tells your server which application should answer when a visitor opens a domain
- Each virtual host can have one SSL certificate. Create a separate certificate for each domain, for example one for `example.com` and one for `www.example.com`
- The virtual host must use a domain name. Devopness can't issue certificates for virtual hosts that use a server IP address
- Adding a certificate saves it in your environment. Deploy the certificate to install it on the server

## Why this exists

Without HTTPS, data travels between the visitor and your server without encryption, and browsers may mark the page as not secure. Getting and renewing certificates by hand takes time. Devopness handles these tasks for you:

1. Checks that your domain points to the server
2. Gets the certificate from Let's Encrypt and installs it for your virtual host
3. Sends visitors who open `http://app.example.com` to `https://app.example.com`
4. Adds a [cron job](/docs/cronjobs), or scheduled job, on your server that renews the certificate before it expires

## Relationship to other concepts

- **[Servers](/docs/servers):** run your application and use the certificate to accept HTTPS connections
- **[Virtual hosts](/docs/virtual-hosts):** connect a domain to your application. Devopness gets the certificate only if your domain's DNS record points to the server. DNS tells browsers which server to use for a domain
- **[Network rules](/docs/network-rules):** must allow incoming traffic on ports 80 and 443, which HTTP and HTTPS use
- **[Cron jobs](/docs/cronjobs):** renew the certificate. You can find the renewal job in the certificate's **Cron Jobs** tab

Background workers and scheduled jobs that don't receive visitors don't need a virtual host or an SSL certificate. See [daemons](/docs/daemons) for background workers.

## Practical example

A team deploys the Node.js application `acme/web` to the server `acme-web-1` in Production. They want visitors to use `shop.example.com`, so they create a virtual host for that domain and point its DNS record to `acme-web-1`. Then they add an SSL certificate for the virtual host and deploy it to the same server.

Visitors to `https://shop.example.com` can sign in and place orders over an encrypted connection. Later, the team repeats these steps for `api.example.com`, which serves their Go API.

## First path in this section

1. [Deploy your application](/docs/applications/deploy-application) to a server
2. [Add a virtual host](/docs/virtual-hosts/add-virtual-host) for your domain and point your DNS record to the server
3. [Add an SSL certificate](/docs/ssl-certificates/add-ssl-certificate) and deploy it to the same server as the virtual host
4. [List your SSL certificates](/docs/ssl-certificates/list-ssl-certificates) to check their status
5. [View an SSL certificate](/docs/ssl-certificates/view-ssl-certificate) to see its linked servers, virtual host and renewal job

## Start here

- [Add a virtual host](/docs/virtual-hosts/add-virtual-host)
- [Add an SSL certificate](/docs/ssl-certificates/add-ssl-certificate)
- [List SSL certificates](/docs/ssl-certificates/list-ssl-certificates)
