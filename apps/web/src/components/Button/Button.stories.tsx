import type { Meta, StoryObj } from '@storybook/react'

import Button, { ButtonType } from '.'
import { iconList } from 'src/helpers/iconLoader'

type Story = StoryObj<Parameters<typeof Button>[0]>

const Default: Story = {
  args: {
    disabled: false,
    typeSize: 'default',
    buttonType: ButtonType.OutlinedAuxiliary,
    onClick: () => {},
    icon: undefined,
    loading: false,
    children: 'Button text',
  },
}

const Primary: Story = {
  args: {
    children: 'Button text',
    disabled: false,
    typeSize: 'default',
  },
  parameters: {
    controls: {
      include: [
        'typeSize',
        'disabled',
        'children',
      ],
    },
  },
}

const Secondary: Story = {
  args: {
    children: 'Button text',
    disabled: false,
    typeSize: 'default',
    buttonType: ButtonType.OutlinedSecondary,
  },
  parameters: {
    controls: {
      include: [
        'typeSize',
        'disabled',
        'children',
      ],
    },
  },
}

const Borderless: Story = {
  args: {
    children: 'Button text',
    disabled: false,
    typeSize: 'default',
    buttonType: ButtonType.Borderless,
  },
  parameters: {
    controls: {
      include: [
        'typeSize',
        'disabled',
        'children',
      ],
    },
  },
}

const OutlinedAuxiliary: Story = {
  args: {
    children: 'Button text',
    disabled: false,
    typeSize: 'default',
    buttonType: ButtonType.OutlinedAuxiliary,
  },
  parameters: {
    controls: {
      include: [
        'typeSize',
        'disabled',
      ],
    },
  },
}

export { Default, Primary, Secondary, Borderless, OutlinedAuxiliary }

export default {
  title: 'Button',
  component: Button,
  argTypes: {
    color: { control: 'color' },
    backgroundColor: { control: 'color' },
    revertOrientation: { control: 'boolean' },
    borderColor: { control: 'color' },
    noMargin: { control: 'boolean' },
    loading: { control: 'boolean' },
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
        ...iconList.map((icon) => icon.accessor),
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
} satisfies Meta<typeof Button>
