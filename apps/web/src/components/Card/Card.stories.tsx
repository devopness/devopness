import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import type { CardProps } from './'
import { Card } from './'
import Container from 'src/components/Forms/Container'

/**
 * Meta configuration for Card component stories
 */
const meta = {
  title: 'Card',
  component: Card,
  parameters: { docs: { source: { type: 'code' } } },
  argTypes: {
    indicator: { control: 'number' },
    icon: { control: 'text' },
  },
  render: (args) => (
    <Container>
      <Card {...args} />
    </Container>
  ),
} satisfies Meta<CardProps>

type Story = StoryObj<CardProps>

/**
 * Default story showing basic card usage
 */
const Default: Story = {
  args: {
    title: 'Example Card',
    subtitle: 'Card subtitle',
    avatarProps: {
      backgroundColor: 'purple.800',
    },
    headerProps: {
      backgroundColor: 'white',
      borderBottomColor: 'slate.300',
    },
    url: '#',
  },
}

/**
 * Story demonstrating card with an icon instead of letter avatar
 */
const WithIcon: Story = {
  args: {
    ...Default.args,
    icon: 'github',
    title: 'GitHub Repository',
  },
}

/**
 * Story showing card with indicator
 */
const WithIndicator: Story = {
  args: {
    ...Default.args,
    indicator: 5,
    title: 'Notifications',
  },
}

/**
 * Story demonstrating card with footer actions
 */
const WithFooter: Story = {
  args: {
    ...Default.args,
    title: 'Card with Actions',
    footer: [
      {
        icon: 'edit',
        label: 'Edit',
        url: '#edit',
        tooltip: 'Edit item',
      },
      {
        icon: {
          name: 'delete',
          color: 'red.500',
        },
        label: 'Delete',
        url: '#delete',
        tooltip: 'Delete item',
      },
    ],
  },
}

export default meta
export { Default, WithIcon, WithIndicator, WithFooter }
