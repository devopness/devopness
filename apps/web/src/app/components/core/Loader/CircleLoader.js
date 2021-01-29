import React from 'react'
import { CometSpinLoader } from 'react-css-loaders'
import { ContainerCometSpinLoader } from './styled'
import { getColor } from 'src/helpers/theme'

const Circle = (props) =>
  <ContainerCometSpinLoader>

    <CometSpinLoader
      color={getColor('secondaryVariant')}
      size={20}
      {...props}
    />
  </ContainerCometSpinLoader>

export default Circle
