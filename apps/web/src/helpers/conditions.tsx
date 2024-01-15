import type { PropsWithChildren } from 'react'
import React from 'react'

interface ConditionProps {
  condition: Boolean
  component: any
}

export function IF({
  component: Component,
  condition,
}: PropsWithChildren<ConditionProps>) {
  if (condition) {
    return Component
  }
  return <React.Fragment />
}
