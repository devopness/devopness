import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import Button, { ButtonType } from '.'
import { iconList } from 'src/helpers/iconLoader'

const availableIcons = iconList.map((icon) => icon.accessor)

export default {
  title: 'Button',
  component: Button,
  argTypes: {
    iconOnly: { control: 'boolean' },
    color: { control: 'color' },
    backgroundColor: { control: 'color' },
    revertOrientation: { control: 'boolean' },
    borderColor: { control: 'color' },
    noMargin: { control: 'boolean' },
    loading: { control: 'boolean' },
    children: { control: 'text', if: { arg: 'iconOnly', truthy: false } },
    typeSize: {
      options: [
        'default',
        'medium',
        undefined,
      ],
      control: {
        type: 'select',
        labels: {
          default: 'default',
          medium: 'medium',
          undefined: 'none',
        },
      },
    },
    onClick: { action: 'Clicked', control: false },
    icon: {
      options: [
        ...availableIcons,
        undefined,
      ],
      control: {
        type: 'select',
        labels: {
          undefined: 'none',
        },
      },
    },
    buttonType: {
      options: [
        ...Object.values(ButtonType),
        undefined,
      ],
      control: {
        type: 'select',
        labels: {
          Borderless: 'Borderless',
          OutlinedAuxiliary: 'Outlined auxiliary',
          OutlinedSecondary: 'Outlined secondary',
          undefined: 'Default',
        },
      },
    },
  },
} as ComponentMeta<typeof Button>

const Template: ComponentStory<typeof Button> = (args) => <Button {...args} />

export const Default = Template.bind({})

Default.args = {
  disabled: false,
  typeSize: 'default',
  buttonType: ButtonType.OutlinedAuxiliary,
  onClick: () => {},
  icon: undefined,
  loading: false,
  children: 'Button text',
}

export const Primary = Template.bind({})

Primary.args = {
  type: 'button',
  children: 'Button text',
  disabled: false,
  typeSize: 'default',
}

Primary.parameters = {
  controls: {
    include: [
      'typeSize',
      'disabled',
      'children',
    ],
  },
}
export const Secondary = Template.bind({})

Secondary.args = {
  type: 'button',
  children: 'Button text',
  disabled: false,
  typeSize: 'default',
  buttonType: ButtonType.OutlinedSecondary,
}

Secondary.parameters = {
  controls: {
    include: [
      'typeSize',
      'disabled',
      'children',
    ],
  },
}
export const Borderless = Template.bind({})

Borderless.args = {
  type: 'button',
  children: 'Button text',
  disabled: false,
  typeSize: 'default',
  buttonType: ButtonType.Borderless,
}

Borderless.parameters = {
  controls: {
    include: [
      'typeSize',
      'disabled',
      'children',
    ],
  },
}
export const OutlinedAuxiliary = Template.bind({})

OutlinedAuxiliary.args = {
  type: 'button',
  children: 'Button text',
  disabled: false,
  typeSize: 'default',
  buttonType: ButtonType.OutlinedAuxiliary,
}

OutlinedAuxiliary.parameters = {
  controls: {
    include: [
      'typeSize',
      'disabled',
    ],
  },
}

export const Icon = Template.bind({}) as any

Icon.args = {
  type: 'button',
  disabled: false,
  typeSize: 'default',
  icon: 'more',
  iconOnly: false,
  children: '',
}

Icon.parameters = {
  controls: {
    include: [
      'typeSize',
      'buttonType',
      'disabled',
      'icon',
      'iconOnly',
      'children',
      'color',
    ],
  },
}
