import type { ComponentProps } from 'react'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import InputRoot, { Input } from '.'
import Container from '../Container'
import type { LabelProps } from '../Label'
import Label from '../Label'

export default {
  title: 'Form/Input',
  component: InputRoot,
  argTypes: {},
  parameters: { docs: { source: { type: 'code' } } },
} as ComponentMeta<typeof InputRoot>

const Template: ComponentStory<typeof InputRoot> = ({ label, ...args }) => (
  <Container>
    {label && (
      <Label
        value={label?.value}
        help={label?.help}
        helpValue={label?.helpValue}
        role={label?.role}
      />
    )}
    <InputRoot {...args} />
  </Container>
)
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

type CIDRBlockProps = ComponentProps<typeof Input.CidrBlock> & {
  label: LabelProps
}
function CIDRBlock({
  label,
  maxCidrSuffix,
  minCidrSuffix,
  ...args
}: CIDRBlockProps) {
  const methods = useForm({ mode: 'all' })

  return (
    <FormProvider {...methods}>
      <Container>
        <Label {...label} />
        <Input.CidrBlock
          key="cidr_block"
          name="cidr_block"
          minCidrSuffix={minCidrSuffix}
          maxCidrSuffix={maxCidrSuffix}
          {...args}
        />
      </Container>
    </FormProvider>
  )
}
CIDRBlock.args = {
  name: 'cidr_block',
  key: 'cidr_block',
  type: 'text',
  placeholder: '10.108.0.0/20',
  label: {
    value: 'CIDR block',
    helpValue:
      "Required format x.x.x.x/y, where 'x' is a number between 0 and 255, and 'y' should be a number between 0 and 32",
    help: true,
  },
  publicStyle: {
    fontStylePlaceholder: 'Placeholder font style',
  },
  disabled: false,
  readOnly: false,
  minCidrSuffix: 16,
  maxCidrSuffix: 28,
}

export { CIDRBlock }
