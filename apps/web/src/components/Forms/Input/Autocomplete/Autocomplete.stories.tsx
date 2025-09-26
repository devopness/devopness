import type { ComponentPropsWithoutRef } from 'react'
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { Autocomplete } from '.'
import Container from 'src/components/Forms/Container'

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
// eslint-disable-next-line import/no-default-export
export default {
  title: 'Form/Input/Autocomplete',
  component: Autocomplete,
  render: (args) => (
    <Container>
      <Autocomplete {...args} />
    </Container>
  ),
} as Meta<React.ComponentPropsWithoutRef<typeof Autocomplete>>
