import React from 'react'

import Logo from 'app/components/core/Logo'
import Text from 'app/components/core/Text'
import { Container } from './styled'

const Signature = (props) => (
  <Container {...props}>
    <Text>
      Made with <Logo variant='white' />
    </Text>
  </Container>
)

export default Signature
