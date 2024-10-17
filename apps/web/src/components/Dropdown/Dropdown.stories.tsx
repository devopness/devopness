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
    color: 'red.500',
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
        'red.500',
        'blue.800',
        'purple.800',
      ],
    },
  },
  args: {
    items: DEFAULT_ITEMS,
    variation: Variation.DefaultButton,
    label: 'ADD SOURCE PROVIDER',
    buttonProps: { revertOrientation: true },
    hideDropdownIcon: false,
    color: 'red.500',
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
