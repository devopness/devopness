import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import Input from '.'
import Container from '../Container'
import Label from '../Label'

export default {
  title: 'Form/Input',
  component: Input,
  argTypes: {},
} as ComponentMeta<typeof Input>

const Template: ComponentStory<typeof Input> = ({ label, ...args }) => {
  return (
    <Container>
      {label && (
        <Label
          value={label?.value}
          help={label?.help}
          helpValue={label?.helpValue}
          role={label?.role}
        />
      )}
      <Input {...args} />
    </Container>
  )
}
export const Default = Template.bind({})

Default.args = {
  name: 'name',
  type: 'text',
  placeholder: 'Placeholder',
  label: { value: 'it is a label', helpValue: 'it is a help', help: true },
  publicStyle: {
    fontStylePlaceholder: 'Placeholder font style',
  },
  disabled: false,
  readOnly: false,
}

Default.parameters = {
  controls: {
    exclude: [
      'publicStyle',
      'error',
    ],
  },
}
export const Error = Template.bind({})

Error.args = {
  name: 'name',
  type: 'text',
  placeholder: 'Placeholder',
  label: { value: 'it is a label', helpValue: 'it is a help', help: true },
  publicStyle: {
    fontStylePlaceholder: 'Placeholder font style',
  },
  error: {
    message: 'It is a error message',
  },
  disabled: false,
  readOnly: false,
}

Error.parameters = {
  controls: {
    exclude: [
      'publicStyle',
    ],
  },
}
export const Number = Template.bind({})

Number.args = {
  name: 'name',
  type: 'number',
  placeholder: 'Placeholder',
  label: { value: 'it is a label', helpValue: 'it is a help', help: true },
  publicStyle: {
    fontStylePlaceholder: 'Placeholder font style',
  },

  disabled: false,
  readOnly: false,
}

Error.parameters = {
  controls: {
    exclude: [
      'publicStyle',
      'error',
    ],
  },
}
