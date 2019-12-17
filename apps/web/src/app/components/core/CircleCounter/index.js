import React from 'react'
import PropTypes from 'prop-types'

import Circle from './Circle'
import Indicators from './Indicators'

import {
  Container,

} from './styled'

const CircleCounter = ({ data, small }) => {
  const { type, counterTypes } = data

  return (
    <Container >
      <Circle data={counterTypes} small={small} title={type} />
      <Indicators data={counterTypes} />
    </Container >
  )
}

CircleCounter.propTypes = {
  small: PropTypes.bool,
  data: PropTypes.shape({
    type: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    counterTypes: PropTypes.object.isRequired
  }).isRequired,
}

CircleCounter.defaultProps = {
  small: false
}

export default CircleCounter
