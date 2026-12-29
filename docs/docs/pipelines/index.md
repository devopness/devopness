---
title: Pipelines
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
  featured:
---

A **pipeline** is an ordered set of steps Devopness runs when you deploy or apply a change to a resource in an environment.

Examples: the deploy pipeline that builds your Node API and copies the release to servers, or a deploy pipeline that applies a network rule to linked servers.

## Think of it like this

- **Resource:** something in an environment with its own settings (for example an application or network rule)
- **Pipeline:** named workflow attached to that resource, with an operation such as deploy
- **Pipeline step:** one task in order (install dependencies, build, sync files, run a script, and similar actions)
- **Action:** the running job you watch in Devopness while a pipeline executes

## About

- Pipelines belong to resources inside an environment, not to the organization as a whole
- When you add an application, Devopness can suggest default pipeline steps from the stack you select (language, framework, and engine version)
- You can add pipelines, edit them, and manage steps when the defaults need changes
- Running a deploy pipeline usually requires at least one server linked to the resource
- After you change pipeline configuration, a new deployment is often required before the changes apply (see the notes on [add a pipeline](/docs/pipelines/add-pipeline) and [add step](/docs/pipelines/steps/add-step))

## Who this is for

- Developers customizing build or deploy commands per application
- Operators running deploy pipelines for infrastructure resources
- Teams wiring incoming webhooks or external CI to an existing deploy pipeline ID

## Why this exists

Deploy and infrastructure updates repeat the same steps.
Pipelines make that sequence explicit, repeatable, and visible in action history.

## Relationship to other concepts

- **[Applications](/docs/applications/):** most teams meet pipelines first on the application **Pipelines** tab; [deploy application](/docs/applications/deploy-application) runs the deploy pipeline you choose
- **[Servers](/docs/servers/):** targets for steps that place releases or apply configuration on a machine
- **Pipeline steps:** documented under [pipeline steps](/docs/pipelines/steps/add-step)

## Practical example

A Laravel application in Production uses the default deploy pipeline created from the PHP stack settings.
The team adds one step to run database migrations, deploys from branch `main`, and confirms the action completes before they add a [virtual host](/docs/virtual-hosts/add-virtual-host).

For a network rule, they open that resource's pipelines tab and [run](/docs/pipelines/run-pipeline) the deploy pipeline once servers are linked, following the same pattern described for other resource types.

## First path in this section

1. Add the resource (usually an [application](/docs/applications/add-application)) in the environment
2. Review pipelines on that resource, or [add a pipeline](/docs/pipelines/add-pipeline) when you need another operation
3. [Add or adjust pipeline steps](/docs/pipelines/steps/add-step) when build or deploy commands need changes
4. [Deploy the application](/docs/applications/deploy-application) or [run a pipeline](/docs/pipelines/run-pipeline) for the resource you are updating

## Common questions

- **Default or custom pipeline?** Start with defaults from your application stack; customize when you need extra commands or a second pipeline for the same app
- **Where is the pipeline ID?** Open the pipeline details page in the app and copy the ID from the URL when webhooks or API automation need it (see [deploy using an incoming hook](/docs/applications/deploy-application-using-incoming-hook))
- **Custom operation?** The add-pipeline guide notes that the `Custom` operation is not fully supported yet; pick a supported operation instead

## Start here

- [Add a pipeline](/docs/pipelines/add-pipeline)
- [View a pipeline](/docs/pipelines/view-pipeline)
- [Run a pipeline](/docs/pipelines/run-pipeline)
- [Add a pipeline step](/docs/pipelines/steps/add-step)
