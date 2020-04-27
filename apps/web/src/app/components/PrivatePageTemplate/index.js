import React from 'react'
import PropTypes from 'prop-types'
import Signature from 'app/components/core/Signature'

import { Container, GridContainer } from './styled'

const PrivatePageTemplate = ({ children, whiteBg }) => {
  return (
    <Container>

      <GridContainer container whiteBg={whiteBg}>
        {children}
      </GridContainer >

      <Signature />
    </Container>
  )
}

PrivatePageTemplate.propTypes = {
  children: PropTypes.node.isRequired,
  whiteBg: PropTypes.bool,
}

export default PrivatePageTemplate
