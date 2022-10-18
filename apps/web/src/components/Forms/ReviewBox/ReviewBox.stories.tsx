import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import ReviewBoxComponent from '.'
import ReviewContentComponent from './ReviewContent'

export default {
  title: 'Form/ReviewBox',
  component: ReviewBoxComponent,
  argTypes: {
    type: {
      options: ['default', 'warning'],
      control: { type: 'radio' },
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
  children: <ReviewContentComponent content="This is a test" icon="error" />,
}

Warning.args = {
  type: 'warning',
  children: <ReviewContentComponent content="This is a test" icon="error" />,
}
