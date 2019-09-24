import React from 'react'

import { Container } from './styled'

import signature from 'assets/images/signature.svg'

const Signature = (props) => (
  <Container {...props}>
    <img
      src={signature}
      alt='Made by Devopness'
      {...props}
    />
  </Container>
)

export default Signature
