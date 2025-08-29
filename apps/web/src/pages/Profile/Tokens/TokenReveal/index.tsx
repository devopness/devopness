import type { SdkModels } from '@devopness/sdk-js'
import { Button, Alert, Label } from '@devopness/ui-react'

import { StyledPre } from './styled'
import CopyToClipboard from 'src/components/CopyToClipboard'
import { Text } from 'src/components/Forms'

interface TokenRevealProps {
  token: SdkModels.PersonalAccessToken | null
  onFinish: () => void
}

function TokenReveal({ token, onFinish }: TokenRevealProps) {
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
      <CopyToClipboard id="token">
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
