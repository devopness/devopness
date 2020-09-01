import React from 'react'
import Signature from '../../app/components/core/Signature'

import { Container, GridContainer } from './styled'

const PrivatePageTemplate: React.FC = ({ children }) => {
  return (
    <Container>
      <GridContainer>
        {children}
      </GridContainer >
      <Signature />
    </Container>
  )
}

export default PrivatePageTemplate
