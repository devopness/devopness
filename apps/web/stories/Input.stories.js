import React from 'react'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'
import styled from 'styled-components'

import Input from 'app/components/core/Forms/InputHook'

export default {
  title: 'Forms/Inputs',
  component: Input,
  decorators: [withKnobs],
}

const Grid = styled.div`
  display: flex;
  flex-direction: column;
`

export const InputDefault = () => (
  <Grid>
    <Input
      name='name'
      type='text'
      label={text('Label', 'Site')}
      variant='outlined'
      placeholder={text('Placeholder', 'www.devopness.com')}
    />
  </Grid>
)

export const InputError = () => {
  const withErrorState = boolean('Error State', true)
  const defaultError = {
    type: 'required',
    message: text('Error message', '*You need to fill thes field')
  }

  return (
    <Grid>
      <Input
        name='name'
        type='text'
        label={text('Label', 'Site')}
        variant='outlined'
        placeholder={text('Placeholder', 'www.devopness.com')}
        error={withErrorState && defaultError}
      />
    </Grid>
  )
}

export const InputHelp = () => {
  return (
    <Grid>
      <Input
        name='name'
        type='text'
        label={text('Label', 'Site')}
        placeholder={text('Placeholder', 'www.devopness.com')}
        tooltip
        tooltipDescription={text('Tooltip Text', 'Help here!')}
      />
    </Grid>
  )
}
