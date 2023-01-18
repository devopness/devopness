import React from 'react'

import { ComponentMeta, ComponentStory } from '@storybook/react'

import Alert from '.'
import Container from '../Container'

export default {
  title: 'Form/Alert',
  component: Alert,
  argTypes: {},
} as ComponentMeta<typeof Alert>

const Template: ComponentStory<typeof Alert> = (args) => (
  <Container>
    <Alert {...args} />
  </Container>
)
export const Default = Template.bind({})

Default.args = {
  type: 'error',
  alertDescription: 'A simple danger alert-check it out!',
}
