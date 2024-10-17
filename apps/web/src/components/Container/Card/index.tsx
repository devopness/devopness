import type { PropsWithChildren } from 'react'
import React from 'react'

import { Container, Grid } from './styled'

type CardContainerProps = {
  className?: string
  id?: string
}

function CardContainer({
  children,
  className,
  id,
}: PropsWithChildren<CardContainerProps>) {
  return (
    <Container
      id={id}
      className={className}
    >
      <Grid>{children}</Grid>
    </Container>
  )
}

export default CardContainer
export type { CardContainerProps }
