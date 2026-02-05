import React from 'react'
import { Label } from '@devopness/ui-react'
import type { Meta, Story } from '@storybook/react-vite'

import type { TextAreaProps } from '.'
import TextArea from '.'
import Container from '../Container'

export default {
  title: 'Form/TextArea',
  component: TextArea,
  argTypes: {
    readOnly: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
    noResize: {
      control: 'boolean',
    },
    hasError: {
      control: 'boolean',
    },
  },
} as Meta

interface TemplateArgs extends TextAreaProps {
  hasError: boolean
}

const Template: Story<TemplateArgs> = ({ hasError, error, ...props }) => (
  <Container>
    <Label
      value="Example"
      helpValue="Help here!"
    />
    <TextArea
      {...props}
      error={hasError ? error : null}
    />
  </Container>
)

export const Default = Template.bind({})

Default.args = {
  readOnly: false,
  disabled: false,
  error: {
    message: 'Please enter a message in the textarea.',
  },
  placeholder: 'Example',
  noResize: false,
  hasError: false,
}

Default.parameters = {
  controls: {
    include: [
      'hasError',
      'error',
      'readOnly',
      'placeholder',
      'noResize',
    ],
  },
}
