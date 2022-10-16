import React from 'react'

import { action } from '@storybook/addon-actions'
import { ComponentMeta, ComponentStory } from '@storybook/react'

import Dropdown, { Variation, DropdownOption } from '.'

const DEFAULT_ITEMS: DropdownOption[] = [
  {
    label: 'Bitbucket',
    icon: { name: 'bitbucket' },
    onClick: action('clicked'),
    disabled: false,
    active: false,
    activeColor: undefined,
  },
  {
    label: 'GitLab',
    icon: { name: 'gitlab' },
    onClick: action('clicked'),
    disabled: false,
    active: false,
    activeColor: undefined,
  },
  {
    label: 'GitHub',
    icon: { name: 'github' },
    onClick: action('clicked'),
    disabled: false,
    active: false,
    activeColor: undefined,
  },
]

export default {
  title: 'Dropwdown',
  component: Dropdown,
  argTypes: {
    hideDropdownIcon: { control: 'boolean' },
  },
} as ComponentMeta<typeof Dropdown>

const Template: ComponentStory<typeof Dropdown> = (args) => (
  <Dropdown {...args} />
)
export const Default = Template.bind({})

Default.args = {
  items: DEFAULT_ITEMS,
  variation: Variation.DefaultButton,
  label: 'ADD SOURCE PROVIDER',
  buttonProps: { revertOrientation: true },
  hideDropdownIcon: false,
  anchorOrigin: {
    vertical: 'bottom',
    horizontal: 'left',
  },
}

Default.parameters = {
  controls: {
    include: ['items', 'label', 'hideDropdownIcon'],
  },
}
