import React from 'react'

import type { ComponentStory } from '@storybook/react'

import Label from '.'
import Container from '../Container'
import Input from '../Input'

export default {
  title: 'Form/Label',
  component: Label,
  argTypes: {
    help: { control: 'boolean' },
  },
}

const Template: ComponentStory<typeof Label> = (args) => (
  <Container>
    <Label {...args} />
    <Input
      name="name"
      type="text"
      placeholder="Ex:"
      disabled
    />
  </Container>
)

export const Default = Template.bind({})

Default.args = {
  value: 'Site',
  help: true,
  helpValue: 'Help here!',
}

Default.parameters = {
  controls: {
    exclude: [
      'role',
    ],
  },
}
