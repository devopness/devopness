import React from 'react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'
import type { UseFormMethods } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import DynamicField from '.'
import Container from '../Container'

export default {
  title: 'DynamicField',
  component: DynamicField,
  decorators: [
    (Story) => {
      const methods = useForm()

      return (
        <FormProvider {...methods}>
          <Story />
        </FormProvider>
      )
    },
  ],
} as ComponentMeta<typeof DynamicField>

const Template: ComponentStory<typeof DynamicField> = (args) => (
  <Container>
    <DynamicField {...args} />
  </Container>
)

export const Default = Template.bind({})
export const TextInput = Template.bind({})
export const NumberInput = Template.bind({})
export const TextArea = Template.bind({})
export const Boolean = Template.bind({})

Default.args = {
  defaultValue: null,
  form: {} as UseFormMethods,
  name: 'Story',
  labelProps: {
    value: 'Default',
  },
  validation: {
    max: 30,
    min: 0,
    required: true,
    type: 'string',
  },
}

TextInput.args = {
  defaultValue: null,
  form: {} as UseFormMethods,
  name: 'Story',
  labelProps: {
    value: 'Text Input',
  },
  validation: {
    max: 30,
    min: 0,
    required: true,
    type: 'string',
  },
}

NumberInput.args = {
  defaultValue: null,
  form: {} as UseFormMethods,
  name: 'Story',
  labelProps: {
    value: 'Number Input',
  },
  validation: {
    max: 30,
    min: 0,
    required: true,
    type: 'number',
  },
}

TextArea.args = {
  defaultValue: null,
  form: {} as UseFormMethods,
  name: 'Story',
  labelProps: {
    value: 'TextArea field',
  },
  validation: {
    max: 30,
    min: 0,
    required: true,
    type: 'text',
  },
}

Boolean.args = {
  defaultValue: null,
  form: {} as UseFormMethods,
  name: 'Story',
  labelProps: {
    value: 'Boolean field',
  },
  validation: {
    max: 30,
    min: 0,
    required: true,
    type: 'boolean',
  },
}
