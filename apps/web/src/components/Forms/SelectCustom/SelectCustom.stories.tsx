import React from 'react'

import type { ComponentStory } from '@storybook/react'
import { ComponentMeta } from '@storybook/react'

import type { OptionProps } from '.'
import SelectCustom from '.'
import Container from '../Container'
import Label from '../Label'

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

export default {
  title: 'Form/Select-Custom',
  component: SelectCustom,
  argTypes: {
    isLoading: { control: 'boolean' },
    hideFirstIcon: { control: 'boolean' },
    hideSecondIcon: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
}

const Template: ComponentStory<typeof SelectCustom> = (args) => {
  return (
    <Container>
      <Label value="Select a Branch" />
      <SelectCustom {...args} />
    </Container>
  )
}

export const Default = Template.bind({})

Default.args = {
  hideFirstIcon: false,
  hideSecondIcon: false,
  disabled: false,
  readOnly: false,
  name: 'select-custom-name',
  options,
}

Default.parameters = {
  controls: {
    include: [
      'hideFirstIcon',
      'hideSecondIcon',
      'disabled',
      'readOnly',
    ],
  },
}

export const SelectError = () => {
  const withErrorState = true
  const defaultError = {
    type: 'required',
    message: '*You need to fill thes field',
  }

  return (
    <Container>
      <Label value="Select a Branch" />
      <SelectCustom
        name="select-custom-name"
        options={[]}
        placeholder="Select..."
        error={withErrorState ? defaultError : undefined}
      />
    </Container>
  )
}

export const SelectLoading = () => {
  return (
    <Container>
      <Label value="Select a Branch" />
      <SelectCustom name="select-custom-name" options={[]} isLoading />
    </Container>
  )
}

export const SelectHelp = () => (
  <Container>
    <Label value="Select a Branch" help helpValue="Help here!" />
    <SelectCustom name="select-custom-name" options={[]} />
  </Container>
)
