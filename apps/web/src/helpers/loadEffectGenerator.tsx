import React from 'react'
import CardLoading from 'src/components/Card/Loading'
import CardContainer from 'src/components/Container/Card'

interface CardLoadProps {
  numberOfCards: number
}
export const CardLoadEffectGenerator = ({ numberOfCards }: CardLoadProps) => (
  <CardContainer>
    {[
      Array.from(Array(numberOfCards)).map((_, index) => (
        <CardLoading key={index} />
      )),
    ]}
  </CardContainer>
)
