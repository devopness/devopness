import React from 'react'

import {
  Wrapper,
  Line,
  Title,
  Paragraph
} from './styled'

interface TextProps {
  title: string;
  subTitle?: string;
}

const Text = ({ title, subTitle }: TextProps): JSX.Element => (
  <Wrapper>
    <Title>{title}</Title>
    <Paragraph>{subTitle}</Paragraph>
    <Line />
  </Wrapper>
)

Text.defaultProps = {
  title: '',
  subTitle: ''
}

export default Text
