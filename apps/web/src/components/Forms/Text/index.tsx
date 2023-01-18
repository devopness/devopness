import React from 'react'

import { Wrapper, Line, Title, Paragraph } from './styled'

interface TextProps {
  title: string
  subTitle?: string
}

const Text = ({ title, subTitle }: TextProps): JSX.Element => (
  <Wrapper>
    <Title className="translate">{title}</Title>
    <Paragraph
      className="translate"
      dangerouslySetInnerHTML={{ __html: subTitle! }}
    />
    <Line />
  </Wrapper>
)

Text.defaultProps = {
  title: '',
  subTitle: '',
}

export default Text
