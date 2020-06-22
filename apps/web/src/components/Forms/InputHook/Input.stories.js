import React from 'react'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'

import Container from '../Container'
import Input from '.'

export default {
  title: 'Forms/Inputs',
  component: Input,
  decorators: [withKnobs],
}

export const InputDefault = () => (
  <Container>
    <Input
      name='name'
      type='text'
      label={text('Label', 'Site')}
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
      <Input
        name='name'
        type='text'
        label={text('Label', 'Site')}
        variant='outlined'
        placeholder={text('Placeholder', 'www.devopness.com')}
        error={withErrorState && defaultError}
      />
    </Container>
  )
}

export const InputHelp = () => {
  return (
    <Container>
      <Input
        name='name'
        type='text'
        label={text('Label', 'Site')}
        placeholder={text('Placeholder', 'www.devopness.com')}
        tooltip
        tooltipDescription={text('Tooltip Text', 'Help here!')}
      />
    </Container>
  )
}
