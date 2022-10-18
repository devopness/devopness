import React from 'react'

import { ContentDetail, ContentDetailProps } from './styled'

interface ReviewBoxProps extends ContentDetailProps {
  children: React.ReactNode
}

const ReviewBoxComponent = ({ children, ...props }: ReviewBoxProps) => {
  return <ContentDetail {...props}>{children}</ContentDetail>
}

export default ReviewBoxComponent
