import React from 'react'

import { Container, Img } from './styled'

import signature from 'assets/images/signature.svg'

const Signature = (props) => (
  <Container {...props}>
    <Img
      src={signature}
      alt='Made by Devopness'
      {...props}
    />
  </Container>
)

export default Signature
