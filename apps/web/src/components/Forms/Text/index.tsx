import React from 'react'

import { Wrapper, Line, Title, Paragraph } from './styled'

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
