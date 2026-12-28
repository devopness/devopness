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

const TOKEN_LABELS: Record<TokenKind, string> = {
  'personal-access-token': 'Personal Access Token',
  'project-api-token': 'Project API Token',
}

const TOKEN_NOUNS: Record<TokenKind, string> = {
  'personal-access-token': 'personal access token',
  'project-api-token': 'project API token',
}

const TOKEN_STRING_HELP: Record<TokenKind, string> = {
  'personal-access-token':
    'Use this personal access token to authenticate with the Devopness API and SDKs',
  'project-api-token':
    'Use this project API token to authenticate and manage resources through the Devopness API and SDKs',
}

const ADD_SUBTITLES: Record<TokenKind, string> = {
  'personal-access-token':
    'This token has access to all your projects and cannot be scoped to a single project.',
  'project-api-token':
    'This token is scoped to this project and inherits the permissions of the selected role.',
}

const ROTATE_SUBTITLE =
  'The previous secret stopped working. Update your integrations with the new value below.'

interface TokenRevealProps {
  /** Kind of token revealed. */
  kind: TokenKind
  /** Whether the token was created or rotated. */
  mode: TokenMode
  /** Token data returned by the API, including the one-time secret. */
  token: RevealedToken
  /** Called by the "Go to Tokens List" button. */
  onFinish: () => void
}

/** Displays the one-time token secret and its details after creation or rotation. */
function TokenReveal({ kind, mode, token, onFinish }: TokenRevealProps) {
  const isMobile = useMediaQuery('(max-width:600px)')
  const isAdd = mode === 'add'
  const isProjectToken = kind === 'project-api-token'
  const tokenLabel = TOKEN_LABELS[kind]
  const tokenNoun = TOKEN_NOUNS[kind]
  const tokenStringHelp = TOKEN_STRING_HELP[kind]

  const title = `${tokenLabel} ${isAdd ? 'generated' : 'rotated'}: ${token.name}`
  const subTitle = isAdd ? ADD_SUBTITLES[kind] : ROTATE_SUBTITLE
  const detailsHelp = isAdd
    ? 'Details of the token you just created'
    : 'Details of the token you just renewed'
  const warning = isAdd
    ? `Make sure to copy the ${tokenNoun} string above. For security reasons, it will only be displayed once.`
    : `Make sure to copy the new ${tokenNoun} string above. The old secret stopped working and the new value will not be shown again.`

  return (
    <>
      <FormText
        title={title}
        subTitle={subTitle}
      />

      <Label
        value="Token Details"
        helpValue={detailsHelp}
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
        helpValue={tokenStringHelp}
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
        alertDescription={warning}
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
