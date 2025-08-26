import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { Label } from '@devopness/ui-react'
import type { Meta } from '@storybook/react'

import type { OptionProps } from '.'
import SelectCustom from '.'
import Container from '../Container'

const options: OptionProps[] = [
  {
    value: 'Fix/DFE_462-Change-application',
    iconNameLabel: 'branch',
    iconNameLabelDescription: 'commit',
    label:
      'Fix/DFE_462-Change-application-terms-lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun',
    labelDescription: 'bdf1ab7e enhc.: Changes:',
  },
  {
    value: 'enh/dgf-991_breadcrumb-home-crumb',
    iconNameLabel: 'branch',
    iconNameLabelDescription: 'commit',
    label: 'enh/dgf-991_breadcrumb-home-crumb',
    labelDescription:
      '(bdf1ab7e) enhc.: Changes: lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun lorem-ipsun-lorem-ipsun-lorem-ipsun-lorem-ipsun',
  },
  {
    value: 'enh/DGF-662-storybook_dynamic-error-return',
    iconNameLabel: 'branch',
    iconNameLabelDescription: 'commit',
    label: 'enh/DGF-662-storybook_dynamic-error-return',
    labelDescription: '(bdf1ab7e) enhc.: Changes:',
  },
]

function Default({ error, helpValue, ...args }: any) {
  const useFormMethods = useForm()
  return (
    <FormProvider {...useFormMethods}>
      <Container>
        <Label
          value="Select a Branch"
          helpValue={helpValue as string | undefined}
        />
        <SelectCustom
          name="select-custom-name"
          error={error ? JSON.parse(error) : undefined}
          {...args}
        />
      </Container>
    </FormProvider>
  )
}

function SelectError(args: any) {
  return Default(args)
}

SelectError.args = {
  error: '{ "type": "required" }',
}

function SelectLoading(args: any) {
  return Default(args)
}

SelectLoading.args = {
  isLoading: true,
}

function SelectHelp({ error, ...args }: any) {
  return Default(args)
}

SelectHelp.args = {
  helpValue: 'Help here!',
}

export { Default, SelectError, SelectLoading, SelectHelp }
// eslint-disable-next-line import/no-default-export
export default {
  title: 'Form/Select-Custom',
  component: SelectCustom,
  argTypes: {
    placeholder: {
      control: 'text',
    },
    className: {
      control: 'text',
    },
    isLoading: {
      control: 'boolean',
    },
    hideFirstIcon: {
      control: 'boolean',
    },
    hideSecondIcon: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    readOnly: {
      control: 'boolean',
    },
    shouldAutoSelectSingleOption: {
      control: 'boolean',
    },
    openMenu: {
      control: 'boolean',
    },
    error: {
      control: 'radio',
      options: [
        '{ "type": "required" }',
        '{ "message": "*This is an error message" }',
        '{ "errors": { "message": "*This is an API error message" } }',
      ],
    },
  },
  args: {
    placeholder: 'Select...',
    hideFirstIcon: false,
    hideSecondIcon: false,
    disabled: false,
    readOnly: false,
    isLoading: false,
    shouldAutoSelectSingleOption: true,
    openMenu: undefined,
    options,
  },
  parameters: {
    controls: {
      sort: 'requiredFirst',
      exclude: [
        'name',
        'inputref',
        'publicStyle',
      ],
      expanded: true,
    },
  },
} as Meta
