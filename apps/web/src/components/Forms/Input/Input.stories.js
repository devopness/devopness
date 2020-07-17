import React from 'react'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'

import Container from '../Container'
import Label from '../Label'
import Input from '.'

export default {
  title: 'Forms/Inputs',
  component: Input,
  decorators: [withKnobs],
}

export const InputDefault = () => (
  <Container>
    <Label value='Site' />
    <Input
      name='name'
      type='text'
      variant='outlined'
      placeholder={text('Placeholder', 'www.devopness.com')}
    />
  </Container>
)

export const InputError = () => {
  const withErrorState = boolean('Error State', true)
  const defaultError = {
    type: 'required',
    message: text('Error message', '*You need to fill thes field')
  }

  return (
    <Container>
      <Label value='Site' />
      <Input
        name='name'
        type='text'
        variant='outlined'
        placeholder={text('Placeholder', 'www.devopness.com')}
        error={withErrorState && defaultError}
      />
    </Container>
  )
}

export const InputNumber = () => {
  return (
    <Container>
      <Label value={text('Label', 'Number of process to keep')} />
      <Input
        name='name'
        type='number'
        defaultValue={1}
      />
    </Container>
  )
}

export const InputHelp = () => {
  return (
    <Container>
      <Label value={text('Label', 'Providers')} help={boolean('Help ', true)} helpValue={text('Tooltip Text', 'Help here!')} />
      <Input
        name='name'
        type='text'
        placeholder={text('Placeholder', 'www.devopness.com')}
      />
    </Container>
  )
}
