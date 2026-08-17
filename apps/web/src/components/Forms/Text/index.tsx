import React from 'react'

import { Line, Paragraph, Title, Wrapper } from './styled'

interface TextProps {
  title: string
  subTitle?: React.ReactNode
  /** Set false when the heading sits directly above cards and the rule adds no structure. */
  showLine?: boolean
}

function Text({ title = '', subTitle = '', showLine = true }: TextProps) {
  return (
    <Wrapper>
      <Title className="translate">{title}</Title>
      <Paragraph className="translate">{subTitle}</Paragraph>
      {showLine ? <Line /> : null}
    </Wrapper>
  )
}

export default Text
