import { action } from '@storybook/addon-actions'
import type { Meta, StoryObj } from '@storybook/react'

import type { DropdownOption } from '.'
import Dropdown, { Variation } from '.'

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
    color: 'tailwind.red.500',
  },
]

const Default: StoryObj<Parameters<typeof Dropdown>[0]> = {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Dropdown',
  component: Dropdown,
  argTypes: {
    hideDropdownIcon: { control: 'boolean' },
    color: {
      control: 'select',
      options: [
        'tailwind.red.500',
        'tailwind.blue.800',
        'tailwind.purple.500',
      ],
    },
  },
  args: {
    items: DEFAULT_ITEMS,
    variation: Variation.DefaultButton,
    label: 'ADD SOURCE PROVIDER',
    buttonProps: { revertOrientation: true },
    hideDropdownIcon: false,
    color: 'tailwind.red.500',
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: 'left',
    },
  },
  parameters: {
    controls: {
      include: [
        'items',
        'label',
        'hideDropdownIcon',
        'color',
      ],
    },
  },
} as Meta<Parameters<typeof Dropdown>[0]>
