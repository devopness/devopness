import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'

import {
  CreditUsageTable,
  SubscriptionDetails,
  UsageProgressBar,
  type SubscriptionDetailsProps,
  type UsageProgressBarProps,
} from './BillingSummary'

const meta: Meta<typeof SubscriptionDetails> = {
  title: 'Billing/Components',
  component: SubscriptionDetails,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story: StoryFn) => {
      // Create a fresh router for each story to avoid state crossing between stories
      const rootRoute = createRootRoute({
        component: () => <Story />,
      })
      const indexRoute = createRoute({
        getParentRoute: () => rootRoute,
        path: '*',
      })
      const routeTree = rootRoute.addChildren([
        indexRoute,
      ])

      const router = createRouter({
        routeTree,
        history: createMemoryHistory(),
      })

      return (
        <div style={{ width: '800px', padding: '2rem', background: '#f8fafc' }}>
          <RouterProvider router={router} />
        </div>
      )
    },
  ],
}

export default meta

type SubscriptionDetailsStory = StoryObj<typeof SubscriptionDetails>

export const SubscriptionDetailsProMatched: SubscriptionDetailsStory = {
  render: (args: SubscriptionDetailsProps) => <SubscriptionDetails {...args} />,
  args: {
    subscription: {
      plan_name: 'Pro',
      current_balance: {
        credits: {
          limit: 1000,
          remaining: 800,
        },
        billing_period_ends_at: '2026-12-31T23:59:59Z',
      },
    } as SubscriptionDetailsProps['subscription'],
  },
}

export const SubscriptionDetailsLowCredits: SubscriptionDetailsStory = {
  render: (args: SubscriptionDetailsProps) => <SubscriptionDetails {...args} />,
  args: {
    subscription: {
      plan_name: 'Free',
      current_balance: {
        credits: {
          limit: 500,
          remaining: 50,
        },
        billing_period_ends_at: '2026-12-31T23:59:59Z',
      },
    } as SubscriptionDetailsProps['subscription'],
  },
}

export const SubscriptionDetailsNoCredits: SubscriptionDetailsStory = {
  render: (args: SubscriptionDetailsProps) => <SubscriptionDetails {...args} />,
  args: {
    subscription: {
      plan_name: 'Pro',
      current_balance: {
        credits: {
          limit: 1000,
          remaining: 0,
        },
        billing_period_ends_at: '2026-12-31T23:59:59Z',
      },
    } as SubscriptionDetailsProps['subscription'],
  },
}

type UsageProgressBarStory = StoryObj<typeof UsageProgressBar>

export const UsageProgressBarNormal: UsageProgressBarStory = {
  render: (args: UsageProgressBarProps) => <UsageProgressBar {...args} />,
  args: {
    subscription: {
      current_balance: {
        credits: {
          limit: 1000,
          remaining: 600,
        },
      },
    } as UsageProgressBarProps['subscription'],
  },
}

export const UsageProgressBarHighUsage: UsageProgressBarStory = {
  render: (args: UsageProgressBarProps) => <UsageProgressBar {...args} />,
  args: {
    subscription: {
      current_balance: {
        credits: {
          limit: 1000,
          remaining: 50,
        },
      },
    } as UsageProgressBarProps['subscription'],
  },
}

type CreditUsageTableStory = StoryObj<typeof CreditUsageTable>

export const CreditUsageTableDefault: CreditUsageTableStory = {
  render: (args: any) => <CreditUsageTable {...args} />,
  args: {
    isLoading: false,
    pageCount: 1,
    pagination: {
      currentPage: 1,
      perPage: 10,
    } as any,
    data: [
      {
        id: 1,
        name: 'Production',
        used_credits: 450,
        project: { id: 1, name: 'Main API' },
      },
      {
        id: 2,
        name: 'Staging',
        used_credits: 120,
        project: { id: 1, name: 'Main API' },
      },
      {
        id: 3,
        name: 'Development',
        used_credits: 30,
        project: { id: 2, name: 'Web App' },
      },
    ] as any,
  },
}
