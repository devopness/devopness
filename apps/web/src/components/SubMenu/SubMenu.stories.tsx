import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import { ButtonType } from '../Button'
import SubMenu, { SubMenuButtonType } from './'

export default {
  title: 'Submenu',
  component: SubMenu,
  argTypes: {},
} as ComponentMeta<typeof SubMenu>

const Template: ComponentStory<typeof SubMenu> = (args) => <SubMenu {...args} />

export const Default = Template.bind({})

Default.args = {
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
}
