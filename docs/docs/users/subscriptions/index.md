---
title: Billing and Plans
intro: Learn how to manage your subscription plan on Devopness.
links:
  overview:
  quickstart:
  previous:
  next:
  guides:
  related:
    - users/subscriptions/upgrade-subscription
    - users/subscriptions/cancel-subscription
  featured:
---

## About billing for Devopness plans and actions

Devopness offers a **Free** plan to get started, plus paid plans (**Pro**, **Growth**, and **Enterprise**) when you need more projects, environments, collaboration controls, and Action Credits.

Independently of the subscription plan of a Devopness project, usage of pipelines is measured with **Action Credits**.

:::note

Devopness consumes one credit per completed action step when running a pipeline

:::

Each Devopness user account receives a certain amount of credits monthly, depending on the user’s active subscription plan.

Credits are consumed from the project owner’s account: if you are collaborating on somebody else’s project as a team member, but you’re not the owner of that project, then your credits will not be consumed when working on that project.

For details, see Usage limits, our [/docs/users/subscriptions/faq], and the live [pricing page](https://devopness.com/pricing/).

## Subscription plans

The current Devopness subscription plans are listed on [Pricing](https://devopness.com/pricing/). Paid plan prices depend on the Action Credit pack you choose each month (the pricing page shows **$ 20/month** for Pro and **$ 145/month** for Growth as the starting amounts).

Summary:

| Plan           | Monthly price                      | Action credit packs (per month)                                                      |
| :------------- | :--------------------------------- | :----------------------------------------------------------------------------------- |
| **Free**       | $0/month                           | 50 credits / month                                                                   |
| **Pro**        | from $20/month (up to $100/month)  | 200 ($20), 500 ($35), 1,000 ($55), 1,500 ($75), or 2,200 ($100) credits / month      |
| **Growth**     | from $145/month (up to $400/month) | 3,500 ($145), 5,000 ($185), 10,000 ($300), 15,000 ($400), or 20,000+ credits / month |
| **Enterprise** | Custom                             | Custom — contact Devopness for pricing                                               |

Upgrade options, credit packs, and the price for your selected pack are shown in the Devopness web app when you manage billing.

## Billing date and subscription renewal

You can view your account's subscription details, payment history and your next billing date in your account's billing settings at [/docs/users/subscriptions/upgrade-subscription]

## Billing settings

You can manage your billing settings, such as subscription plans and payment methods in your account's billing settings at [/docs/users/subscriptions/upgrade-subscription]

## Overages

At the moment Devopness does not allow usage-based billing, so user projects cannot consume more credits than the amount included in the user’s active subscription plan.

There will be no surprises in your monthly or annual billing, as Devopness will charge you upfront for the included amounts of credits in your subscription plan.

You can see the amount of credits included in your account's billing settings at Billing & Plans

## Usage limits

There are some limits when using Devopness actions, depending on the subscription plan.
These limits are subject to change every time our plans are updated. For details, see our [pricing page](https://devopness.com/pricing/).

Below you have a table with the current applied limits, per plan, followed by an explanation on the impact of each limit:

|                                                              | Free       | Pro        | Growth     | Enterprise |
| :----------------------------------------------------------- | :--------- | :--------- | :--------- | :--------- |
| **Max parallel actions, per server**                         | 1          | 5          | 10         | 50         |
| **Max parallel actions, per pipeline**                       | 1          | 5          | 10         | 50         |
| **Max amount of time an action step log remains accessible** | 24 hours   | 7 days     | 30 days    | Custom     |
| **Max execution time, per action step**                      | 10 minutes | 15 minutes | 15 minutes | Custom     |
| **Max API requests, per minute**                             | 30         | 60         | 120        | Custom     |

When configuring a server or pipeline, setting `max_parallel_actions` to `0` uses your plan's maximum allowance shown in the table above.

- **Max parallel actions, per server**: Users can control how many actions can run simultaneously on each server, so the server resources are used the way that is most suitable for each user environment

- **Max parallel actions, per pipeline**: User pipelines may run custom action steps that could lead to race conditions if executed concurrently. Devopness allows user to define which pipelines can have multiple actions executing it at the same time and how many parallel actions are allowed to be started running that pipeline.

- **Max execution time, per action step**: Each pipeline step executed by an action can run for up to the maximum execution time of your plan (see the table above). If an action step reaches this limit, the step is moved to the “failed” status and the action fails to complete.

## Usage policy

In addition to the usage limits, you must ensure that you use Devopness within our [/docs/legal/terms-of-service]
