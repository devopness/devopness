import React from 'react'

import type { ComponentStory } from '@storybook/react'

import Container from '../Forms/Container'
import Card from './'
import CardLoading from './Loading'
import { iconList } from 'src/helpers/iconLoader'

const availableIcons = iconList.map((icon) => icon.accessor)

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
}

const Template: ComponentStory<typeof Card> = (args) => {
  return (
    <Container>
      <Card
        onClickView={() => {}}
        onClickAction={() => {}}
        actionButton="edit"
        {...args}
      />
    </Container>
  )
}

export const Default = Template.bind({})

Default.args = {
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
}

const LoadingTemplate = () => (
  <Container>
    <CardLoading />
  </Container>
)

export const Loading: ComponentStory<typeof Card> = LoadingTemplate.bind({})
