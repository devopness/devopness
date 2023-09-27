import React from 'react'

import { Container, ArrowShape } from './styled'

interface ArrowFletchingProps {
  fill: string
  stroke: string
  style?: any
  onClick?: any
}

const ArrowFletching = ({
  fill,
  stroke,
  style,
  onClick,
}: ArrowFletchingProps) => (
  <Container onClick={onClick}>
    <ArrowShape
      fill={fill}
      stroke={stroke}
      style={style}
    >
      <path d="M 0 0 L 0.84 0.42 Q 0.92 0.5 0.84 0.58 L 0 1 L 1 1 L 1 0 Z" />
    </ArrowShape>
  </Container>
)

export default ArrowFletching
