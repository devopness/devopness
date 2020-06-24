import React from 'react'

import { withKnobs, text } from '@storybook/addon-knobs'

import Container from '../Container'
import Alert from '.'

export default {
  title: 'Forms/Alerts',
  component: Text,
  decorators: [withKnobs],
}

export const Error = () => (
  <Container>
    <Alert
      type={'error'}
      alertDescription={text('Title', 'A simple danger alert-check it out!')}
    />
  </Container>
)

export const Success = () => (
  <Container>
    <Alert
      type={'success'}
      alertDescription={text('Title', 'A simple success alert-check it out!')}
    />
  </Container>
)

export const Warning = () => (
  <Container>
    <Alert
      type={'warning'}
      alertDescription={text('Title', 'A simple warning alert-check it out!')}
    />
  </Container>
)
