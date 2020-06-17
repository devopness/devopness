import React from 'react'
import { BubbleSpinLoader } from 'react-css-loaders'

import { getColor } from 'app/helpers/theme'

const CircleBubbleSpinLoader = (props) =>
  <BubbleSpinLoader
    color={getColor('primary')}
    size={6}
    {...props}
  />

export default CircleBubbleSpinLoader
