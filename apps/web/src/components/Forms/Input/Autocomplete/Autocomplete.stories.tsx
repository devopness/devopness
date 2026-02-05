import type { ComponentPropsWithoutRef } from 'react'
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import Container from 'src/components/Forms/Container'

import { Autocomplete } from '.'

type Story = StoryObj<ComponentPropsWithoutRef<typeof Autocomplete>>

const Default: Story = {
  args: {
    inputProps: {
      labelProps: {
        value: 'Source Provider',
      },
    },
    autocompleteProps: {
      open: true,
      options: [
        'github',
        'gitlab',
        'bitbucket',
      ],
    },
  },
}

export { Default }

export default {
  title: 'Form/Input/Autocomplete',
  component: Autocomplete,
  render: (args) => (
    <Container>
      <Autocomplete {...args} />
    </Container>
  ),
} as Meta<React.ComponentPropsWithoutRef<typeof Autocomplete>>
