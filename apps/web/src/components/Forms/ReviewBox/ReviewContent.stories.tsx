import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import ReviewBoxComponent from '.'
import Container from '../Container'
import ReviewContentComponent from './ReviewContent'

export default {
  title: 'Form/ReviewContent',
  component: ReviewContentComponent,
} as ComponentMeta<typeof ReviewContentComponent>

const JSXComponentTest = () => (
  <span>
    this is a link for{' '}
    <a
      href="https://www.devopness.com/"
      target="__blank"
    >
      Devopness
    </a>
  </span>
)

const Template: ComponentStory<typeof ReviewContentComponent> = (args) => (
  <Container>
    <ReviewBoxComponent type="default">
      <ReviewContentComponent {...args} />
    </ReviewBoxComponent>
  </Container>
)

export const Default = Template.bind({})
export const BoldText = Template.bind({})
export const WithIcon = Template.bind({})
export const WithJSXContent = Template.bind({})

Default.args = {
  content: 'this is a test',
  fontWeightBold: false,
  icon: '',
  iconBackgroundColor: 'transparent',
  iconColor: 'primary',
  iconSize: 16,
}

BoldText.args = {
  content: 'this is a test',
  fontWeightBold: true,
  icon: '',
  iconBackgroundColor: 'transparent',
  iconColor: 'primary',
  iconSize: 16,
}

WithIcon.args = {
  content: 'this is a test',
  fontWeightBold: false,
  icon: 'error',
  iconBackgroundColor: 'transparent',
  iconColor: 'primary',
  iconSize: 16,
}

WithJSXContent.args = {
  content: JSXComponentTest(),
  fontWeightBold: false,
  icon: 'error',
  iconBackgroundColor: 'transparent',
  iconColor: 'primary',
  iconSize: 16,
}
