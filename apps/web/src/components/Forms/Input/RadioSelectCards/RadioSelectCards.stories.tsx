import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import Container from 'src/components/Forms/Container'

import { RadioInput } from '.'

type Story = StoryObj<React.ComponentPropsWithoutRef<typeof RadioInput>>

const Default: Story = {
  args: {
    name: 'provider',
    data: [
      {
        id: 'aws',
        icon: 'aws',
        label: 'Amazon Web Services',
        value: 'aws',
      },
      {
        id: 'digitalocean',
        icon: 'digitalocean',
        label: 'Digital Ocean',
        value: 'digitalocean',
      },
      {
        id: 'gcp',
        icon: 'gcp',
        label: 'Google Cloud Platform',
        value: 'gcp',
      },
      {
        id: 'bitbucket',
        icon: 'bitbucket',
        label: 'Bitbucket',
        value: 'bitbucket',
      },
      {
        id: 'gitlab',
        icon: 'gitlab',
        label: 'GitLab',
        value: 'gitlab',
      },
      {
        id: 'github',
        icon: 'github',
        label: 'GitHub',
        value: 'github',
      },
    ],
  },
}

export { Default }

export default {
  title: 'Form/Input/Radio',
  component: RadioInput,
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
    },
  },
  render: (args) => (
    <Container>
      <RadioInput {...args} />
    </Container>
  ),
} as Meta<React.ComponentPropsWithoutRef<typeof RadioInput>>
