import { Alert, CopyToClipboard, Label } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { Text } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type useServer from 'src/services/hooks/server'
import type { useServerCommands } from 'src/services/hooks/server'

import { StyledPre } from './styled'

interface ConnectionStepProps {
  connectCommand:
    | NonNullable<
        ReturnType<typeof useServerCommands>['data']
      >['connect_command']
    | undefined
  ipAddress:
    | NonNullable<ReturnType<typeof useServer>['data']>['ip_address']
    | undefined
}

function ConnectStep(props: ConnectionStepProps) {
  const isMobile = useMediaQuery('(max-width:600px)')

  return (
    <>
      <Text
        title={`Connect your ${label.server} to Devopness`}
        subTitle="Follow these steps to connect your server to Devopness"
      />

      <Alert
        type="warning"
        alertDescription="Make sure you have administrative (sudo) access to your server before proceeding with the connection."
      />

      <Label
        value="Connect to your server"
        helpValue="Use this commandto SSH into your server"
      />
      <CopyToClipboard
        id="server-ip"
        alwaysVisible={isMobile}
      >
        <StyledPre>
          <code>ssh root@{props.ipAddress}</code>
        </StyledPre>
      </CopyToClipboard>

      <Label
        value="Run the connection command"
        helpValue="This command will set up the necessary permissions for Devopness"
      />
      <CopyToClipboard
        id="connect-command"
        alwaysVisible={isMobile}
      >
        <StyledPre>
          <code>{props.connectCommand}</code>
        </StyledPre>
      </CopyToClipboard>
    </>
  )
}

export { ConnectStep }
