---
title: Credentials
links:
  overview:
  quickstart:
  previous:
  next: credentials/add-credential
  guides:
    - credentials/add-credential
    - credentials/remove-credential
  related:
  featured:
---

A **credential** stores access for one provider account in a single environment, so Devopness can provision cloud servers, reach git repositories, and run deploys without sharing personal passwords across the team.

Examples: an AWS access key for Production EC2, a GitHub token that can clone `acme/api`, or a DigitalOcean token for Staging Droplets.

## Think of it like this

- **Environment:** separate infrastructure setup inside a project (own servers, applications, credentials, and pipelines)
- **Cloud provider credential:** lets Devopness create and manage servers on that cloud in this environment
- **Source provider credential:** lets Devopness read your git repositories when you add or deploy applications
- **Credential scope:** credentials belong to one environment; Production and Development use different ones unless you add the same provider twice

## About

- Credentials are environment-scoped, not organization-wide
- You can add more than one credential per provider when different teams or accounts need separate access
- Cloud credentials are required before you [provision a server](/docs/servers/add-server) on that provider
- Source credentials are required when Devopness must clone a private repository for an application

## Who this is for

- Developers adding git or cloud access for deploys
- Operators who keep automation accounts separate from personal logins
- Teams using MCP or the API to audit which providers are configured per environment

## Why this exists

Deploy and provision actions need trusted provider access.
Credentials keep that access in Devopness per environment so the right project uses the right cloud account and git identity.

## Relationship to other concepts

- **[Servers](/docs/servers/):** cloud provisioning guides ask for a matching credential in the same environment
- **[Applications](/docs/applications/):** need a source credential that can read the connected repository
- **[Pipelines](/docs/pipelines/):** run after your application and servers exist; they do not replace credentials for git or cloud APIs

## Supported providers in this section

**Cloud providers** (provision and manage servers):

- [AWS](/docs/credentials/add-aws-credential)
- [Azure](/docs/credentials/add-azure-credential)
- [GCP](/docs/credentials/add-gcp-credential)
- [DigitalOcean](/docs/credentials/add-digitalocean-credential)
- [Hetzner](/docs/credentials/add-hetzner-credential)

**Source providers:** add through [add a credential](/docs/credentials/add-credential) (for example GitHub, GitLab, or Bitbucket).

Each add page explains what token or key to create on the provider side.

## Practical example

A team adds `acme-github` in Production so Devopness can deploy private repos.
They add `acme-aws-prod` for EC2 provisioning and a separate `acme-aws-dev` credential in Development so test instances never use production cloud keys.

## First path in this section

1. Open the target environment in your project
2. [Add a credential](/docs/credentials/add-credential): pick cloud or source provider, then follow the provider-specific page
3. [List credentials](/docs/credentials/list-credentials) to confirm name, provider, and type
4. Continue to [add a server](/docs/servers/add-server) or [add an application](/docs/applications/add-application)

## Common questions

- **One credential or many?** One per automation account is common; add another when a different cloud account or git identity should stay isolated
- **Personal or shared account?** Prefer a dedicated automation user on git hosts so deploy access does not depend on one person's login
- **Wrong environment?** Credentials do not move between environments: add them again in the other environment if both need the same provider

## Start here

- [Add a credential](/docs/credentials/add-credential)
- [List credentials](/docs/credentials/list-credentials)
- [View a credential](/docs/credentials/view-credential)
