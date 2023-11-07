import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import ReviewBoxComponent from '.'
import Container from '../Container'
import ReviewContentComponent from './ReviewContent'
import { iconList } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

const availableIcons = iconList.map((icon) => icon.accessor)
export default {
  title: 'Form/ReviewContent',
  component: ReviewContentComponent,
  argTypes: {
    icon: {
      control: {
        type: 'select',
        options: availableIcons,
      },
    },
    iconBackgroundColor: {
      control: {
        type: 'color',
      },
    },
    iconColor: {
      control: {
        type: 'color',
      },
    },
    prefix: {
      control: {
        type: 'text',
      },
    },
    backgroundColor: {
      control: {
        type: 'color',
      },
    },
  },
  args: {
    iconColor: getColor('primary'),
  },
} as ComponentMeta<typeof ReviewContentComponent>

function JSXComponentTest() {
  return (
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
}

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
  iconColor: getColor('primary'),
  iconSize: 16,
}

BoldText.args = {
  content: 'this is a test',
  fontWeightBold: true,
  icon: '',
  iconBackgroundColor: 'transparent',
  iconColor: getColor('primary'),
  iconSize: 16,
}

WithIcon.args = {
  content: 'this is a test',
  fontWeightBold: false,
  icon: 'error',
  iconBackgroundColor: 'transparent',
  iconColor: getColor('primary'),
  iconSize: 16,
}

WithJSXContent.args = {
  content: JSXComponentTest(),
  fontWeightBold: false,
  icon: 'error',
  iconBackgroundColor: 'transparent',
  iconColor: getColor('primary'),
  iconSize: 16,
}
