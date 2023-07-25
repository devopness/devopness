import React from 'react'

import type { Meta, Story } from '@storybook/react'

import Container from '../Forms/Container'
import type { InputProps } from '../Forms/Input'
import Input from '../Forms/Input'
import Label from '../Forms/Label'

export default {
  title: 'ErrorMessage',
  component: Input,
  argTypes: {
    hasError: { control: 'boolean' },
  },
} as Meta

interface TemplateArgs extends InputProps {
  hasError: boolean
}

const Template: Story<TemplateArgs> = ({ hasError, ...props }) => {
  return (
    <Container>
      <Label value="Input" />
      <Input
        name="name"
        type="text"
        placeholder="Description input"
        error={hasError ? props.error : null}
      />
    </Container>
  )
}

export const Default = Template.bind({})

Default.args = {
  error: {
    message: 'It is a error message',
  },
  hasError: true,
}

Default.parameters = {
  controls: {
    include: [
      'hasError',
      'error',
    ],
  },
}
