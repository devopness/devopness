import React from 'react'

import type { ContentDetailProps } from './styled'
import { ContentDetail } from './styled'

interface ReviewBoxProps extends ContentDetailProps {
  children: React.ReactNode
}

function ReviewBoxComponent({ children, ...props }: ReviewBoxProps) {
  return <ContentDetail {...props}>{children}</ContentDetail>
}

export default ReviewBoxComponent
