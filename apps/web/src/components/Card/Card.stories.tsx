import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import Card from './'
import CardLoading from './Loading'
import Container from 'src/components/Forms/Container'
import { iconList } from 'src/helpers/iconLoader'

type Story = StoryObj<React.ComponentPropsWithoutRef<typeof Card>>

const Default: Story = {
  args: {
    showIndicator: true,
    indicator: 3,
    headerBackgroundColor: '#FFF',
    headerBorderBottomColor: '#FFF',
    hideSubtitle: false,
    avatarWrapperBackgroundColor: '#FFC03B',
    showActionButton: true,
    showViewButton: true,
    title: 'Example Network Rules',
    subtitle: 'Updated July 15, 2020',
    viewUrl: 'https://app.devopness.com',
  },
}

const Loading: Story = {
  render: () => (
    <Container>
      <CardLoading />
    </Container>
  ),
}

const availableIcons = iconList.map((icon) => icon.accessor)

export { Default, Loading }
// eslint-disable-next-line import/no-default-export
export default {
  title: 'Card',
  component: Card,
  argTypes: {
    headerBackgroundColor: { control: 'color' },
    headerBorderBottomColor: { control: 'color' },
    avatarWrapperBackgroundColor: { control: 'color' },
    showIndicator: { control: 'boolean' },
    hideSubtitle: { control: 'boolean' },
    indicator: { control: 'number' },
    actionButton: {
      control: 'radio',
      options: [
        'add',
        'edit',
      ],
    },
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
  },
  render: (args) => (
    <Container>
      <Card
        onClickAction={() => {
          alert('action button clicked')
        }}
        actionButton="edit"
        title="Card"
        avatarWrapperBackgroundColor="primary"
        {...args}
      />
    </Container>
  ),
} as Meta<typeof Card>
