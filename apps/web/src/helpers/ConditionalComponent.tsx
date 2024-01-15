import React, { memo } from 'react'

type ConditionalComponentProps = {
  condition: boolean
  children: React.ReactNode
}

function ConditionalComponent({
  condition,
  children,
}: ConditionalComponentProps) {
  return condition ? <>{children}</> : <></>
}

export default memo(ConditionalComponent)
