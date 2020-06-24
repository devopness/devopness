import React from 'react'
import { withKnobs, text } from '@storybook/addon-knobs'

import { getColor } from 'app/helpers/theme'

import Container from '.'

export default {
  title: 'Forms/Container',
  component: Container,
  decorators: [withKnobs],
}

export const Default = () => (
  <Container
    styles={{
      bgWrapperContent: text('Background Color', getColor('server')),
      height: text('Background Height', '200'),
    }}
  />
)
