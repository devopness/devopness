import React from 'react'
import PropTypes from 'prop-types'

import {
  Wrapper,
  Line,
  Title,
  Paragraph
} from './styled'

const Text = ({ title, subTitle }) => (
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

Text.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string
}

export default Text
