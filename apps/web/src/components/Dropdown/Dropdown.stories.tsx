import React from 'react'

import { action } from '@storybook/addon-actions'
import type { ComponentMeta, ComponentStory } from '@storybook/react'

import type { DropdownOption } from '.'
import Dropdown, { Colors, Variation, DropdownProps } from '.'

const DEFAULT_ITEMS: DropdownOption[] = [
  {
    label: 'Bitbucket',
    icon: { name: 'bitbucket' },
    onClick: action('clicked'),
    disabled: true,
    tooltip: 'This item is blocked',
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
  {
    label: 'Remove',
    icon: { name: 'github' },
    onClick: action('clicked'),
    disabled: false,
    active: false,
    activeColor: undefined,
    color: Colors.failed,
  },
]

export default {
  title: 'Dropdown',
  component: Dropdown,
  argTypes: {
    hideDropdownIcon: { control: 'boolean' },
    color: {
      control: 'select',
      options: Object.keys(Colors),
    },
  },
} as ComponentMeta<typeof Dropdown>

const Template: ComponentStory<typeof Dropdown> = (args) => {
  const { color } = args as unknown as {
    color: string
  }
  return (
    <Dropdown
      {...args}
      items={args.items?.map((item) => {
        return {
          ...item,
          color: Colors[color as keyof typeof Colors],
        } as DropdownOption
      })}
    />
  )
}
export const Default = Template.bind({}) as any

Default.args = {
  items: DEFAULT_ITEMS,
  variation: Variation.DefaultButton,
  label: 'ADD SOURCE PROVIDER',
  buttonProps: { revertOrientation: true },
  hideDropdownIcon: false,
  color: Colors.failed,
  anchorOrigin: {
    vertical: 'bottom',
    horizontal: 'left',
  },
}

Default.parameters = {
  controls: {
    include: [
      'items',
      'label',
      'hideDropdownIcon',
      'color',
    ],
  },
}
