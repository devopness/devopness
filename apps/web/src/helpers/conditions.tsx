import React, { PropsWithChildren } from 'react'

interface ConditionProps {
  condition: Boolean
  component: any
}

export const IF = ({
  component: Component,
  condition,
}: PropsWithChildren<ConditionProps>) => {
  if (condition) {
    return Component
  }
  return <React.Fragment />
}
