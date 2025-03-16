import React from 'react'

import CardLoading from 'src/components/Card/Loading'
import {
  StyledCardListContainer,
  StyledGrid,
} from 'src/pages/Projects/Dashboard/styled'

interface CardLoadProps {
  numberOfCards: number
}
export function CardLoadEffectGenerator({ numberOfCards }: CardLoadProps) {
  return (
    <StyledCardListContainer>
      <StyledGrid>
        {[
          Array.from(Array(numberOfCards)).map((_, index) => (
            <CardLoading key={index} />
          )),
        ]}
      </StyledGrid>
    </StyledCardListContainer>
  )
}
