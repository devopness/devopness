import React from 'react'

import { getColor } from 'app/helpers/theme'

import { BarLoader } from './styled'

const Bar = (props) =>
  <BarLoader
    color={getColor('secondaryVariant')}
    size={4}
    {...props}
  />

export default Bar
