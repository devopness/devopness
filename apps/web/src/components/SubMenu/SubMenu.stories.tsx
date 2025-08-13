import type { Meta, StoryObj } from '@storybook/react'

import SubMenu, { SubMenuButtonType } from './'
import { ButtonType } from 'src/components/Button'

const Default: StoryObj<Parameters<typeof SubMenu>[0]> = {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Submenu',
  component: SubMenu,
  args: {
    navigateButtons: [
      {
        typeAction: SubMenuButtonType.NavigationLink,
        label: 'SSL Certificates',
        icon: 'lock',
        buttonType: ButtonType.OutlinedAuxiliary,
        disabled: false,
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
    navigateUrl: (pathname) => pathname,
  },
} as Meta<Parameters<typeof SubMenu>[0]>
