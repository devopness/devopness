import { Text } from '@components/Forms'
import type { SdkModels } from '@devopness/sdk-js'
import { Alert, Button, CopyToClipboard, Label } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'

import { StyledPre } from './TokenReveal.styled'

interface TokenRevealProps {
  token: SdkModels.ApiToken | null
  onFinish: () => void
}

function TokenReveal({ token, onFinish }: TokenRevealProps) {
  const isMobile = useMediaQuery('(max-width:600px)')

  return (
    <>
      <Text title={`Token generated: ${token?.name}`} />

      <Alert
        type="warning"
        alertDescription="For security reasons, this token will only be displayed once. Make sure to copy it now before leaving this page."
      />

      <Label
        value="Token"
        helpValue="Use this token to authenticate and manage resources through the Devopness API and SDKs"
      />
      <CopyToClipboard
        id="token"
        alwaysVisible={isMobile}
      >
        <StyledPre>
          <code>{token?.token}</code>
        </StyledPre>
      </CopyToClipboard>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <Button onClick={onFinish}>Go to Tokens List</Button>
      </div>
    </>
  )
}

export { TokenReveal }
