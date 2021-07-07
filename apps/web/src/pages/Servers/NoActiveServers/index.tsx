import React from 'react'

import useLocation from 'src/hooks/useLocation'

import EMPTY_SERVER_IMAGE from 'src/assets/images/empty-server-image.png'

import {
  Container,
  Illustration,
  Text,
  Button,
} from '../../../components/Forms'

import { Img, GridButtons, ConfirmButton } from './styled'

const NoActiveServers = () => {
  const { navigate, location } = useLocation()

  function navigateToAddServer() {
    navigate(`${location.pathname}servers/add/`)
  }

  return (
    <Container>
      <Text
        title="A server to unleash all environment resources"
        subTitle={`
            Everything in environments need a server to be allocated. Instance a
            server using Devopness or give us access to a existing one in the “ADD
            SERVER” section below.
          `}
      />
      <Illustration>
        <Img src={EMPTY_SERVER_IMAGE} />
      </Illustration>
      <GridButtons>
        <ConfirmButton>
          <Button type="button" onClick={navigateToAddServer}>
            ADD SERVER
          </Button>
        </ConfirmButton>
      </GridButtons>
    </Container>
  )
}

export default NoActiveServers
