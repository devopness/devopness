import React from 'react'

import { Line, Paragraph, Title, Wrapper } from './styled'

interface TextProps {
  title: string
  subTitle?: React.ReactNode
}

function Text({ title = '', subTitle = '' }: TextProps) {
  return (
    <Wrapper>
      <Title className="translate">{title}</Title>
      <Paragraph className="translate">{subTitle}</Paragraph>
      <Line />
    </Wrapper>
  )
}

export default Text
