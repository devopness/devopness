import {
  Alert,
  Button,
  CopyToClipboard,
  FormText,
  Label,
  TokenStatus,
} from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { formatDateTime } from 'src/utils/timeFormatters'

import { DetailsContainer, StyledPre } from './styled'
import type { TokenKind, TokenMode } from '.'

interface RevealedToken {
  name: string
  token: string | null
  expires_at: string
  status?: 'active' | 'expired' | 'revoked'
  role?: { name: string } | null
  created_at?: string
  updated_at?: string
}

interface TokenRevealProps {
  kind: TokenKind
  mode: TokenMode
  token: RevealedToken
  onFinish: () => void
}

function TokenReveal({ kind, mode, token, onFinish }: TokenRevealProps) {
  const isMobile = useMediaQuery('(max-width:600px)')
  const isAdd = mode === 'add'
  const isProjectToken = kind === 'api-token'
  const tokenLabel = isProjectToken
    ? 'project API token'
    : 'personal access token'

  return (
    <>
      <FormText
        title={`${isProjectToken ? 'Project API Token' : 'Personal Access Token'} ${isAdd ? 'generated' : 'rotated'}: ${token.name}`}
        subTitle={
          isAdd
            ? isProjectToken
              ? 'This token is scoped to this project and inherits the permissions of the selected role.'
              : 'This token has access to all your projects and cannot be scoped to a single project.'
            : 'The previous secret stopped working. Update your integrations with the new value below.'
        }
      />

      <Label
        value="Token Details"
        helpValue={
          isAdd
            ? 'Details of the token you just created'
            : 'Details of the token you just renewed'
        }
      />
      <DetailsContainer>
        <div>
          <strong>Name:</strong> {token.name}
        </div>
        {token.status && (
          <div>
            <strong>Status:</strong>{' '}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                verticalAlign: 'middle',
              }}
            >
              <TokenStatus status={token.status} />
            </span>
          </div>
        )}
        {isProjectToken && token.role?.name && (
          <div>
            <strong>Role:</strong> {token.role.name}
          </div>
        )}
        <div>
          <strong>Expires At:</strong> {formatDateTime(token.expires_at)}
        </div>
        {token.updated_at && (
          <div>
            <strong>Updated At:</strong> {formatDateTime(token.updated_at)}
          </div>
        )}
        {token.created_at && (
          <div>
            <strong>Created At:</strong> {formatDateTime(token.created_at)}
          </div>
        )}
      </DetailsContainer>

      <Label
        value="Token String"
        helpValue={
          isProjectToken
            ? 'Use this project API token to authenticate and manage resources through the Devopness API and SDKs'
            : 'Use this personal access token to authenticate with the Devopness API and SDKs'
        }
      />
      <CopyToClipboard
        id="token"
        alwaysVisible={isMobile}
      >
        <StyledPre>
          <code>{token.token}</code>
        </StyledPre>
      </CopyToClipboard>

      <Alert
        type="warning"
        alertDescription={
          isAdd
            ? `Make sure to copy the ${tokenLabel} string above. For security reasons, it will only be displayed once.`
            : `Make sure to copy the new ${tokenLabel} string above. The old secret stopped working and the new value will not be shown again.`
        }
      />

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
export type { RevealedToken }
