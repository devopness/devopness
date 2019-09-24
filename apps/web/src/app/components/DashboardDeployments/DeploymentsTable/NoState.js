import React from 'react'
import sshKeyImage from 'assets/images/ssh_key.svg'

import { Container, Image, Text } from './styled'

const TableNoState = () => {
  return (
    <Container>
      <Image src={sshKeyImage} alt='Add SSH Key' />

      <Text>
        Insert your SSH keys!
      </Text>
    </Container>
  )
}

export default TableNoState
