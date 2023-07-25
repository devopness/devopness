import React from 'react'

import Select from '.'
import Container from '../Container'
import Label from '../Label'

export default {
  title: 'Form/Selects',
  component: Select,
  argTypes: {
    name: { control: 'string' },
    placeholder: { control: 'string' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
}

export const Default = (args: any) => {
  return (
    <Container>
      <Label value="Providers" />
      <Select
        {...args}
        name="select-name"
        publicStyle={{
          fontStyleValue: 'normal',
          fontStylePlaceholder: 'normal',
        }}
        options={[
          { value: 'GitHub', label: 'GitHub' },
          { value: 'Gitlab', label: 'Gitlab' },
          { value: 'Bitbucket', label: 'Bitbucket' },
        ]}
      />
    </Container>
  )
}

export const SelectError = (args: any) => {
  const defaultError = {
    type: 'required',
    message: '*You need to fill this field',
  }

  return (
    <Container>
      <Label value="Providers" />
      <Select
        {...args}
        name="select-name"
        options={[]}
        placeholder="Select..."
        error={defaultError}
      />
    </Container>
  )
}

export const SelectIcon = (args: any) => (
  <Container>
    <Label value="Providers" />
    <Select
      {...args}
      name="select-name"
      options={[
        { icon: 'github', value: 'GitHub', label: 'GitHub' },
        { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
        { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' },
      ]}
    />
  </Container>
)

export const SelectLoading = (args: any) => {
  return (
    <Container>
      <Label value="Providers" />
      <Select {...args} name="select-name" options={[]} isLoading />
    </Container>
  )
}

export const SelectHelp = () => (
  <Container>
    <Label value="Providers" help helpValue="Help here!" />
    <Select name="select-name" options={[]} placeholder="Select..." />
  </Container>
)

const createLinkIcons = [
  'add',
  'connect',
  'launch',
  'edit',
  'settings',
]

export const SelectCreateLink = (args: any) => (
  <Container>
    <Label value="Providers" />
    <Select
      {...args}
      name="select-name"
      options={[
        { icon: 'github', value: 'GitHub', label: 'GitHub' },
        { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
        { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' },
        {
          icon: createLinkIcons[0],
          value: 'Connect a new source provider account',
          label: 'Connect a new source provider account',
          isCreateLink: true,
        },
      ]}
    />
  </Container>
)
