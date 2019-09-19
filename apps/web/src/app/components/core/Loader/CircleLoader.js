import React from 'react'
import { CometSpinLoader } from 'react-css-loaders'

import { getColor } from 'app/helpers/theme'

const Circle = (props) =>
  <CometSpinLoader
    color={getColor('secondaryVariant')}
    size={20}
    {...props}
  />

export default Circle
