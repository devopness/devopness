import React from 'react'

import { getImageAssetURLFor } from 'src/helpers/assets'
import { Container, Img } from './styled'

const Signature = () => (
  <Container>
    <Img src={getImageAssetURLFor('signature.svg')} alt='Made by Devopness' />
  </Container>
)

export default Signature
