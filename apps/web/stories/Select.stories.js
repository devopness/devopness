import React from 'react'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'

import Select from 'app/components/core/Forms/SelectHook'

export default {
  title: 'Forms/Selects',
  component: Select,
  decorators: [withKnobs],
}

export const SelectDefault = () => (
  <Select
    options={[
      { value: 'GitHub', label: 'GitHub' },
      { value: 'Gitlab', label: 'Gitlab' },
      { value: 'Bitbucket', label: 'Bitbucket' }
    ]}
    label={text('Label', 'Providers')}
    placeholder={text('Placeholder', 'Select...')}
  />
)

export const SelectError = () => {
  const withErrorState = boolean('Error State', true)
  const defaultError = {
    type: 'required',
    message: text('Error message', '*You need to fill thes field')
  }

  return (
    <Select
      options={[]}
      label={'Providers'}
      placeholder='Select...'
      error={withErrorState && defaultError}
    />
  )
}

export const SelectIcon = () => (
  <Select
    options={[
      { icon: 'gitHub', value: 'GitHub', label: 'GitHub' },
      { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
      { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' }
    ]}
    label={'Providers'}
    placeholder='Select...'
  />
)

export const SelectLoading = () => {
  const withLoadingState = boolean('Loading', true)

  return (
    <Select
      options={[]}
      label={'Providers'}
      placeholder='Select...'
      isLoading={withLoadingState}
    />
  )
}
