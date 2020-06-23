import React from 'react'
import PropTypes from 'prop-types'

import {
  Line,
  Title,
  Paragraph
} from './styled'

const Text = ({ title, subTitle }) => (
  <>
    <Title>{title}</Title>
    <Paragraph>{subTitle}</Paragraph>
    <Line />
  </>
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
