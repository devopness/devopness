import React, { PropsWithChildren } from 'react'

import { Container, Grid } from './styled'

export interface CardContainerProps {
  className?: string
}

const CardContainer = ({
  children,
  className,
}: PropsWithChildren<CardContainerProps>) => (
  <Container className={className}>
    <Grid>{children}</Grid>
  </Container>
)

export default CardContainer
