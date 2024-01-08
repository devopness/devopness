import React from 'react'

import type { Meta } from '@storybook/react'

import SubMenu, { SubMenuButtonType } from './'
import { ButtonType } from 'src/components/Button'

function Default(args: any) {
  return <SubMenu {...args} />
}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Submenu',
  component: SubMenu,
  args: {
    navigateButtons: [
      {
        typeAction: SubMenuButtonType.Link,
        label: 'EDIT',
        color: '#9198A5',
        icon: 'edit',
        buttonType: ButtonType.OutlinedAuxiliary,
        disabled: false,
      },
      {
        typeAction: SubMenuButtonType.Link,
        label: 'SSL Certificates',
        icon: 'lock',
        buttonType: ButtonType.OutlinedAuxiliary,
        disabled: false,
      },
      {
        typeAction: SubMenuButtonType.Link,
        label: 'ENVIRONMENTS VARIABLES',
        buttonType: ButtonType.OutlinedSecondary,
        disabled: false,
      },
      {
        typeAction: SubMenuButtonType.Link,
        label: 'DEPLOYMENTS',
        disabled: false,
      },
    ],
    navigateCrumbs: [
      {
        label: 'Devopness Web App',
        list: [
          { brokenSequence: false, label: 'Devopness Web App' },
          { brokenSequence: true, label: 'Devopness Backend' },
          { brokenSequence: false, label: 'All Projects' },
        ],
      },
      {
        link: { url: 'http://www.devopness.com' },
        label: 'Configuration Files',
        list: [
          { brokenSequence: false, label: 'Pipeline' },
          { brokenSequence: false, label: 'Configuration Files' },
          { brokenSequence: false, label: 'SSL Certificates' },
          { brokenSequence: false, label: 'Deployments' },
          { brokenSequence: true, label: 'Deploy' },
          { brokenSequence: false, label: 'All Modules' },
        ],
      },
      {
        link: { url: 'http://www.devopness.com' },
        label: 'USER_DATABASE',
        list: [],
      },
    ],
    helpLink: 'http://www.devopness.com/docs-embed',
    settings: {
      pipelines: true,
      linked_resources: true,
      configuration_files: true,
      variables: true,
    }
  },
} as Meta<Parameters<typeof SubMenu>[0]>
