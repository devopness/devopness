import type React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { ToggleContent } from './'

const Default: StoryObj<React.ComponentPropsWithoutRef<typeof ToggleContent>> =
  {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'ToggleContent',
  component: ToggleContent,
  args: {
    hidden: true,
    children: 'hidden value',
  },
  parameters: {
    controls: {
      sort: 'requiredFirst',
    },
  },
} as Meta<typeof ToggleContent>
