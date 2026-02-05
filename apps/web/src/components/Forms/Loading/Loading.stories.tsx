import React from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'

import LoadingStepper from '.'
import Container from '../Container'

export default {
  title: 'Form/Loading',
  component: LoadingStepper,
  argTypes: {},
} as ComponentMeta<typeof LoadingStepper>

const Template: ComponentStory<typeof LoadingStepper> = (args) => (
  <Container>
    <LoadingStepper {...args} />
  </Container>
)
export const Default = Template.bind({})

Default.parameters = {
  controls: {
    exclude: [
      'ariaLabel',
    ],
  },
}
