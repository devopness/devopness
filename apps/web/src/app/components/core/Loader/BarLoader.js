import React from 'react'
import { BarLoader } from 'react-css-loaders'

import { getColor } from 'src/helpers/theme'

const Bar = (props) =>
  <BarLoader
    color={getColor('secondaryVariant')}
    size={4}
    {...props}
  />

export default Bar
