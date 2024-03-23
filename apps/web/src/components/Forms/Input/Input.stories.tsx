import type { ComponentPropsWithoutRef } from 'react'
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { Input } from '.'
import Container from 'src/components/Forms/Container'

type Story = StoryObj<ComponentPropsWithoutRef<typeof Input>>

const Default: Story = {
  args: {
    name: 'name',
    type: 'text',
    placeholder: 'Placeholder',
    label: { value: 'it is a label', helpValue: 'it is a help', help: true },
    publicStyle: {
      fontStylePlaceholder: 'Placeholder font style',
    },
    disabled: false,
    readOnly: false,
  },
  parameters: {
    controls: {
      exclude: [
        'publicStyle',
        'error',
      ],
    },
  },
}

const Error: Story = {
  args: {
    name: 'name',
    type: 'text',
    placeholder: 'Placeholder',
    label: { value: 'it is a label', helpValue: 'it is a help', help: true },
    publicStyle: {
      fontStylePlaceholder: 'Placeholder font style',
    },
    error: {
      message: 'It is a error message',
    },
    disabled: false,
    readOnly: false,
  },
  parameters: {
    controls: {
      exclude: [
        'publicStyle',
      ],
    },
  },
}

const Number: Story = {
  args: {
    name: 'name',
    type: 'number',
    placeholder: 'Placeholder',
    label: { value: 'it is a label', helpValue: 'it is a help', help: true },
    publicStyle: {
      fontStylePlaceholder: 'Placeholder font style',
    },
    disabled: false,
    readOnly: false,
  },
  parameters: {
    controls: {
      exclude: [
        'publicStyle',
        'error',
      ],
    },
  },
}

export { Default, Number, Error }
// eslint-disable-next-line import/no-default-export
export default {
  title: 'Form/Input',
  component: Input,
  parameters: { docs: { source: { type: 'code' } } },
  render: (args) => (
    <Container>
      <Input {...args} />
    </Container>
  ),
} as Meta<React.ComponentPropsWithoutRef<typeof Input>>
