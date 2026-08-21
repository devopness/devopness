import React from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'
import { getColor } from 'src/helpers/theme'

import ReviewBoxComponent from '.'
import { Container } from '@devopness/ui-react'
import ReviewContentComponent from './ReviewContent'

export default {
  title: 'Form/ReviewContent',
  component: ReviewContentComponent,
  argTypes: {
    icon: {
      control: {
        type: 'text',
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
    iconColor: getColor('purple.800'),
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
  iconBackgroundColor: 'transparent',
  iconColor: getColor('purple.800'),
  iconSize: 16,
}

BoldText.args = {
  content: 'this is a test',
  fontWeightBold: true,
  iconBackgroundColor: 'transparent',
  iconColor: getColor('purple.800'),
  iconSize: 16,
}

WithIcon.args = {
  content: 'this is a test',
  fontWeightBold: false,
  icon: 'error',
  iconBackgroundColor: 'transparent',
  iconColor: getColor('purple.800'),
  iconSize: 16,
}

WithJSXContent.args = {
  content: JSXComponentTest(),
  fontWeightBold: false,
  icon: 'error',
  iconBackgroundColor: 'transparent',
  iconColor: getColor('purple.800'),
  iconSize: 16,
}
