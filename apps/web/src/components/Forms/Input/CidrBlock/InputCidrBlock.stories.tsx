import type { ComponentPropsWithoutRef } from 'react'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { LabelProps } from '@devopness/ui-react'
import { Label } from '@devopness/ui-react'
import type { Meta, StoryObj } from '@storybook/react'

import { InputCidrBlock } from '.'
import { Container } from 'src/components/Forms'

function FormWrapper({ children }: { children: React.ReactNode }) {
  const methods = useForm({
    mode: 'all',
  })

  return <FormProvider {...methods}>{children}</FormProvider>
}

const Default: StoryObj<ComponentPropsWithoutRef<typeof InputCidrBlock>> = {}

export { Default }
// eslint-disable-next-line import/no-default-export
export default {
  title: 'Form/Input/CidrBlock',
  component: InputCidrBlock,
  argTypes: {},
  args: {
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
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
    },
  },
  render: ({ label, minCidrSuffix, maxCidrSuffix, ...args }) => (
    <FormWrapper>
      <Container>
        <Label {...label} />
        <InputCidrBlock
          key="cidr_block"
          name="cidr_block"
          minCidrSuffix={minCidrSuffix}
          maxCidrSuffix={maxCidrSuffix}
          {...args}
        />
      </Container>
    </FormWrapper>
  ),
} as Meta<
  ComponentPropsWithoutRef<typeof InputCidrBlock> & { label: LabelProps }
>
