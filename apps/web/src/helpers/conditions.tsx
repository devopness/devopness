import React, { PropsWithChildren } from 'react'

interface ConditionProps {
  condition: Boolean
  conponent: any
}

export const IF = ({
  conponent: Conponent,
  condition,
}: PropsWithChildren<ConditionProps>) => {
  if (condition) {
    return Conponent
  }
  return <React.Fragment />
}
