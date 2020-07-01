import React from 'react'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'

import Container from '../Container'
import Select from '.'
import Label from '../Label'

export default {
  title: 'Forms/Selects',
  component: Select,
  decorators: [withKnobs],
}

export const SelectDefault = () => (
  <Container>
    <Label value={text('Label', 'Providers')} />
    <Select
      label={text('Label', 'Providers')}
      options={[
        { value: 'GitHub', label: 'GitHub' },
        { value: 'Gitlab', label: 'Gitlab' },
        { value: 'Bitbucket', label: 'Bitbucket' }
      ]}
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
      <Label value={text('Label', 'Providers')} />
      <Select
        options={[]}
        placeholder='Select...'
        error={withErrorState && defaultError}
      />
    </Container>
  )
}

export const SelectIcon = () => (
  <Container>
    <Label value={text('Label', 'Providers')} />
    <Select
      options={[
        { icon: 'gitHub', value: 'GitHub', label: 'GitHub' },
        { icon: 'gitlab', value: 'Gitlab', label: 'Gitlab' },
        { icon: 'bitbucket', value: 'Bitbucket', label: 'Bitbucket' }
      ]}
      placeholder='Select...'
    />
  </Container>
)

export const SelectLoading = () => {
  const withLoadingState = boolean('Loading', true)

  return (
    <Container>
      <Label value={text('Label', 'Providers')} />
      <Select
        options={[]}
        placeholder='Select...'
        isLoading={withLoadingState}
      />
    </Container>
  )
}

export const SelectHelp = () => (
  <Container>
    <Label value={text('Label', 'Providers')} help={boolean('Help ', true)} helpValue={text('Tooltip Text', 'Help here!')} />
    <Select
      options={[]}
      placeholder='Select...'
    />
  </Container>
)
