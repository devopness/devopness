import { Button } from '@devopness/ui-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'

import { ResourceDataCard } from './index'

const meta: Meta<typeof ResourceDataCard> = {
  title: 'Components / Resources / ResourceDataCard',
  component: ResourceDataCard,
  tags: [
    'autodocs',
  ],
  decorators: [
    (Story) => {
      // Create a fresh router for each story to avoid state crossing between stories
      const rootRoute = createRootRoute({
        component: Story,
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

      return <RouterProvider router={router} />
    },
  ],
  args: {
    defaultExpanded: false,
  },
}

export default meta
type Story = StoryObj<typeof ResourceDataCard>

export const OrganizationCard: Story = {
  args: {
    headerLabel: 'Organization',
    title: 'Acme Corp Org',
    prefixNode: (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#6366f1',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '20px',
        }}
      >
        A
      </div>
    ),
    items: [
      { label: 'Projects', value: '12' },
      { label: 'Teams', value: '4' },
      { label: 'Created At', value: 'March 14, 2026' },
    ],
    actions: (
      <>
        <Button
          typeSize="medium"
          buttonType="outlinedSecondary"
        >
          view details
        </Button>
      </>
    ),
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
}

export const ApplicationCard: Story = {
  args: {
    headerLabel: 'Application Name',
    title: 'frontend-web-app',
    prefixNode: (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#10b981',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '20px',
        }}
      >
        F
      </div>
    ),
    items: [
      {
        label: 'Stack',
        value: 'Node.js',
        icon: 'nodejs',
      },
      {
        label: 'Repository',
        value: 'github.com/acme/frontend',
        isUrl: true,
        url: 'https://github.com/acme/frontend',
        isExternalUrl: true,
      },
      { label: 'Current Version', value: 'v1.4.2' },
      { label: 'Status', value: 'Deploying' },
    ],
    actions: (
      <>
        <Button
          typeSize="medium"
          buttonType="outlinedSecondary"
        >
          view details
        </Button>
        <Button
          typeSize="medium"
          onClick={() => alert('Deploy clicked')}
        >
          deploy
        </Button>
      </>
    ),
    defaultExpanded: true,
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
}

export const CredentialCard: Story = {
  args: {
    headerLabel: 'Credential',
    title: 'aws.production.credentials',
    prefixNode: (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#f59e0b',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '20px',
        }}
      >
        a
      </div>
    ),
    items: [
      {
        label: 'Provider',
        value: 'Amazon Web Services',
        icon: 'aws',
      },
      { label: 'Provider Type', value: 'Cloud Provider' },
    ],
    actions: (
      <>
        <Button
          typeSize="medium"
          buttonType="outlinedSecondary"
          icon="edit"
        >
          edit
        </Button>
        <Button
          noPadding
          typeSize="medium"
          buttonType="borderless"
          color="#ef4444"
          icon="delete"
        >
          remove
        </Button>
      </>
    ),
    defaultExpanded: false,
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
}
