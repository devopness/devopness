import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { Label } from '@devopness/ui-react'
import type { Meta } from '@storybook/react'

import Select from '.'
import Container from '../Container'

function Default({ error, helpValue, ...args }: any) {
  const useFormMethods = useForm()
  return (
    <FormProvider {...useFormMethods}>
      <Container>
        <Label
          value="Providers"
          helpValue={helpValue as string | undefined}
        />
        <Select
          name="select-name"
          error={error ? JSON.parse(error) : undefined}
          {...args}
        />
      </Container>
    </FormProvider>
  )
}

const SelectError = (args: any) => Default(args)

SelectError.args = {
  error: '{ "type": "required" }',
}

const SelectIcon = (args: any) => Default(args)

SelectIcon.args = {
  options: [
    {
      icon: 'github',
      value: 'GitHub',
      label: 'GitHub',
    },
    {
      icon: 'gitlab',
      value: 'Gitlab',
      label: 'Gitlab',
    },
    {
      icon: 'bitbucket',
      value: 'Bitbucket',
      label: 'Bitbucket',
    },
  ],
}

const SelectLoading = (args: any) => Default(args)

SelectLoading.args = {
  isLoading: true,
}

const SelectHelp = ({ error, ...args }: any) => Default(args)

SelectHelp.args = {
  helpValue: 'Help here!',
}

const SelectCreateLink = (args: any) => Default(args)

const createLinkIcons = [
  'add',
  'connect',
  'launch',
  'edit',
  'settings',
]

SelectCreateLink.args = {
  options: [
    {
      icon: 'github',
      value: 'GitHub',
      label: 'GitHub',
    },
    {
      icon: 'gitlab',
      value: 'Gitlab',
      label: 'Gitlab',
    },
    {
      icon: 'bitbucket',
      value: 'Bitbucket',
      label: 'Bitbucket',
    },
    {
      icon: createLinkIcons[0],
      value: 'Connect a new source provider account',
      label: 'Connect a new source provider account',
      isCreateLink: true,
    },
  ],
}

export {
  Default,
  SelectError,
  SelectIcon,
  SelectLoading,
  SelectHelp,
  SelectCreateLink,
}
// eslint-disable-next-line import/no-default-export
export default {
  title: 'Form/Selects',
  component: Select,
  argTypes: {
    placeholder: {
      control: 'text',
    },
    className: {
      control: 'text',
    },
    isDisabled: {
      control: 'boolean',
    },
    readOnly: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
    isCreatable: {
      control: 'boolean',
    },
    shouldAutoSelectSingleOption: {
      control: 'boolean',
    },
    menuIsOpen: {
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
    options: [
      {
        value: 'GitHub',
        label: 'GitHub',
      },
      {
        value: 'Gitlab',
        label: 'Gitlab',
      },
      {
        value: 'Bitbucket',
        label: 'Bitbucket',
      },
    ],
    publicStyle: {
      fontStyleValue: 'normal',
      fontStylePlaceholder: 'normal',
    },
    isDisabled: false,
    isLoading: false,
    readOnly: false,
    shouldAutoSelectSingleOption: true,
    menuIsOpen: undefined,
    isCreatable: false,
    error: '',
    noOptionsMessage: 'No options, add custom message here...',
  },
  parameters: {
    controls: {
      sort: 'requiredFirst',
      exclude: [
        'name',
        'publicStyle',
      ],
      expanded: true,
    },
  },
} as Meta
