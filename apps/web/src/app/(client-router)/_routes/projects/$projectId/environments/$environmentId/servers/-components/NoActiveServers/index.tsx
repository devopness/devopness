import { useNavigate } from '@tanstack/react-router'
import { FormText as Text } from '@devopness/ui-react'
import EMPTY_SERVER_IMAGE from 'src/assets/images/empty-server-image.png'
import { Button, Container, Illustration } from 'src/components/Forms'
import { Analytics } from 'src/helpers/Analytics'

import { ButtonGroup, Img } from './styled'

interface NoActiveServersProps {
  projectId: string | number
  environmentId: string | number
  showServerList?: boolean
}

function NoActiveServers({
  projectId,
  environmentId,
  showServerList = false,
}: NoActiveServersProps) {
  const navigate = useNavigate()

  const navigateToAddServer = () => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers/add`,
    })
  }

  const navigateToServerList = () => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers`,
    })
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
            Analytics.trackActionEvent('Server Add Button Clicked', {})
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
