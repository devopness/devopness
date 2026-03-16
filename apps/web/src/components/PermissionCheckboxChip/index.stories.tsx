import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { PermissionCheckboxChip } from './index'

const meta: Meta<typeof PermissionCheckboxChip> = {
  title: 'Components/PermissionCheckboxChip',
  component: PermissionCheckboxChip,
  parameters: {
    layout: 'centered',
  },
  tags: [
    'autodocs',
  ],
  argTypes: {
    onChange: { action: 'toggled' },
  },
}

export default meta
type Story = StoryObj<typeof PermissionCheckboxChip>

export const Default: Story = {
  args: {
    label: 'View',
    isChecked: false,
    hint: 'Permission to view details',
  },
}

export const Checked: Story = {
  args: {
    label: 'Edit',
    isChecked: true,
  },
}

export const CheckedWithWarningError: Story = {
  args: {
    label: 'Delete',
    isChecked: false,
    hasError: true,
  },
}

export const DisabledUnchecked: Story = {
  args: {
    label: 'Admin',
    isChecked: false,
    disabled: true,
  },
}

export const DisabledChecked: Story = {
  args: {
    label: 'Read',
    isChecked: true,
    disabled: true,
  },
}

// Interactive story to demonstrate the toggle behavior
export const Interactive: Story = {
  render: (args: any) => {
    const [
      isChecked,
      setIsChecked,
    ] = useState(args.isChecked)
    return (
      <PermissionCheckboxChip
        {...args}
        isChecked={isChecked}
        onChange={(checked) => {
          setIsChecked(checked)
          args.onChange(checked)
        }}
      />
    )
  },
  args: {
    label: 'Deploy',
    isChecked: false,
  },
}
