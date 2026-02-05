import React from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'

import ReviewBoxComponent from '.'
import Container from '../Container'
import ReviewContentComponent from './ReviewContent'

export default {
  title: 'Form/ReviewBox',
  component: ReviewBoxComponent,
  argTypes: {
    type: {
      options: [
        'default',
        'warning',
      ],
      control: {
        type: 'radio',
      },
    },
  },
} as ComponentMeta<typeof ReviewBoxComponent>

const Template: ComponentStory<typeof ReviewBoxComponent> = (args) => (
  <ReviewBoxComponent {...args} />
)

export const Default = Template.bind({})
export const Warning = Template.bind({})

Default.args = {
  type: 'default',
  children: (
    <Container>
      <ReviewContentComponent
        content="This is a test"
        icon="error"
      />
    </Container>
  ),
}

Warning.args = {
  type: 'warning',
  children: (
    <Container>
      <ReviewContentComponent
        content="This is a test"
        icon="error"
      />
    </Container>
  ),
}
