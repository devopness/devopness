import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'

import SubMenu, { SubMenuButtonType } from './'

const Default: StoryObj<Parameters<typeof SubMenu>[0]> = {}

export { Default }

export default {
  title: 'Submenu',
  component: SubMenu,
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
    navigateButtons: [
      {
        typeAction: SubMenuButtonType.NavigationLink,
        label: 'SSL Certificates',
        icon: 'lock',
        buttonType: 'outlinedAuxiliary',
        disabled: false,
        isExternalUrl: false,
        target: '_self',
      },
    ],
    navigateCrumbs: [
      {
        label: 'Devopness Web App',
        list: [
          {
            brokenSequence: false,
            label: 'Devopness Web App',
          },
          {
            brokenSequence: true,
            label: 'Devopness Backend',
          },
          {
            brokenSequence: false,
            label: 'All Projects',
          },
        ],
      },
      {
        link: {
          url: 'http://www.devopness.com',
        },
        label: 'Configuration Files',
        list: [
          {
            brokenSequence: false,
            label: 'Pipeline',
          },
          {
            brokenSequence: false,
            label: 'Configuration Files',
          },
          {
            brokenSequence: false,
            label: 'SSL Certificates',
          },
          {
            brokenSequence: false,
            label: 'Deployments',
          },
          {
            brokenSequence: true,
            label: 'Deploy',
          },
          {
            brokenSequence: false,
            label: 'All Modules',
          },
        ],
      },
      {
        link: {
          url: 'http://www.devopness.com',
        },
        label: 'USER_DATABASE',
        list: [],
      },
    ],
    helpLink:
      'http://www.devopness.com/docs?docusaurus-data-embed&docusaurus-data-theme="light"',
    deploy: {
      enable: true, // Disable this bool or delete this object to hide remove
      errors: {
        message: 'Delete the errors object to enable deploy',
      },
    },
    actions: {
      operations: [
        'Start',
        'Stop',
        'Restart',
        'Get Status',
      ].map((label) => ({
        label,
        name: label,
      })),
      errors: {
        message: 'Delete the errors object to enable moreActions',
      },
    },
    settings: {
      pipelines: true,
      linked_resources: true,
      configuration_files: true,
      variables: true,
      archive: false,
      unarchive: true,
      errors: {
        message: 'Delete the errors object to enable settings',
      },
    },
    edit: {
      enable: true, // Disable this bool or delete this object to hide edit
      errors: {
        message: 'Delete the errors object to enable edit',
      },
    },
    remove: {
      enable: true, // Disable this bool or delete this object to hide remove
      errors: {
        message: 'Delete the errors object to enable edit',
      },
    },
    navigateUrl: (pathname: any) => pathname,
    navigate: (() => {}) as unknown as any,
  },
} as Meta<Parameters<typeof SubMenu>[0]>
