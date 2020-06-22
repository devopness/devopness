import React from 'react'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'

import Container from '../Container'
import Select from '.'

export default {
  title: 'Forms/Selects',
  component: Select,
  decorators: [withKnobs],
}

export const SelectDefault = () => (
  <Container>
    <Select
      options={[
        { value: 'GitHub', label: 'GitHub' },
        { value: 'Gitlab', label: 'Gitlab' },
        { value: 'Bitbucket', label: 'Bitbucket' }
      ]}
      label={text('Label', 'Providers')}
      placeholder={text('Placeholder', 'Select...')}
    />
  </Container>
)

export const SelectError = () => {
  const withErrorState = boolean('Error State', true)
  const defaultError = {
    type: 'required',
    message: text('Error message', '*You need to fill thes field')
  }

  return (
    <Container>
      <Select
        options={[]}
        label={'Providers'}
        placeholder='Select...'
        error={withErrorState && defaultError}
      />
    </Container>
  )
}

export const SelectIcon = () => (
  <Container>
    <Select
      options={[
        { icon: 'gitHub', value: 'GitHub', label: 'GitHub' },
        { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
        { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' }
      ]}
      label={'Providers'}
      placeholder='Select...'
    />
  </Container>
)

export const SelectLoading = () => {
  const withLoadingState = boolean('Loading', true)

  return (
    <Container>
      <Select
        options={[]}
        label={'Providers'}
        placeholder='Select...'
        isLoading={withLoadingState}
      />
    </Container>

  )
}
