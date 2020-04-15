import React from 'react'
import PropTypes from 'prop-types'

import {
  Container,
} from './styled'

const Section = ({ children }) => (
  <Container>
    {children}
  </Container>
)

Section.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Section
