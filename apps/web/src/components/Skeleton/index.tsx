import React from 'react'

import { SkeletonEffect } from './styled'

interface SkeletonProps {
  className?: string
  widthPercent?: number
  heightPercent?: number
  width?: number
  height?: number
  borderRadius?: number
}

const Skeleton = (props: SkeletonProps) => {
  return (
    <SkeletonEffect
      className={props.className}
      {...props}
    />
  )
}

export default Skeleton
