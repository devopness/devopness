import React from 'react'

import {
  Container,
  Illustration,
  Text,
  Button,
} from '../../../components/Forms'
import { Img, ButtonGroup } from './styled'
import EMPTY_SERVER_IMAGE from 'src/assets/images/empty-server-image.png'
import { Analytics } from 'src/helpers/Analytics'
import { navigateTo } from 'src/hooks/breadcrumb'
import useLocation from 'src/hooks/useLocation'
interface NoActiveServersProps {
  showServerList?: boolean
}

const NoActiveServers = ({ showServerList = false }: NoActiveServersProps) => {
  const { location } = useLocation()

  const navigateToAddServer = navigateTo(
    `${location.pathname}${
      !/\/$/g.test(location.pathname) ? '/' : ''
    }servers/add/`
  )

  const navigateToServerList = navigateTo(
    `${location.pathname}${!/\/$/g.test(location.pathname) ? '/' : ''}servers/`
  )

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
      <ButtonGroup showServerList={showServerList}>
        {showServerList && (
          <Button
            type="button"
            buttonType="outlinedSecondary"
            onClick={navigateToServerList}
          >
            SERVERS LIST
          </Button>
        )}
        <Button
          type="button"
          onClick={() => {
            Analytics.trackActionEvent('Server Add Button Clicked')
            navigateToAddServer()
          }}
        >
          ADD SERVER
        </Button>
      </ButtonGroup>
    </Container>
  )
}

export default NoActiveServers
