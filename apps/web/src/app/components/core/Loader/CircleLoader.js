import React from 'react'

import { getColor } from 'app/helpers/theme'

import { CircleLoader } from './styled'

const Circle = (props) =>
  <CircleLoader
    color={getColor('secondaryVariant')}
    size={20}
    {...props}
  />

export default Circle
