import React from 'react'
import { withKnobs, text } from '@storybook/addon-knobs'

import { getColor } from 'app/helpers/theme'

import Container from './index'
import Forms from '../index'

export default {
  title: 'Forms/Container',
  component: Forms,
  decorators: [withKnobs],
}

export const ContainerDefault = () => (
  <Container
    styles={{
      bgWrapperContent: text('Background Color', getColor('server')),
      height: text('Background Height', '200'),
    }}
  />
)
