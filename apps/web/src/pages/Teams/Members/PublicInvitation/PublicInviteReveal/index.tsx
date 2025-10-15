import { Button, Alert, Label, CopyToClipboard } from '@devopness/ui-react'

import type { PublicInviteProps } from '../../New'
import { StyledPre } from './styled'
import { Text } from 'src/components/Forms'

interface PublicInviteRevealProps {
  invite: PublicInviteProps
  onFinish: () => void
}

function PublicInviteReveal({ invite, onFinish }: PublicInviteRevealProps) {
  return (
    <>
      <Text title={`Public invite generated`} />

      <Alert
        type="warning"
        alertDescription="For security reasons, this invite link will only be displayed once. Make sure to copy it now before leaving this page."
      />

      <Label
        value="Public invite link"
        helpValue="Use this link to invite users to your team"
      />
      <CopyToClipboard id="invite">
        <StyledPre>
          <code>{`${process.env.DEVOPNESS_URL_WEB_APP}/teams-invitations/${invite.id}/accept?token=${invite.token}&team=${invite.team}&project=${invite.project}`}</code>
        </StyledPre>
      </CopyToClipboard>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <Button onClick={onFinish}>Go to Invitations List</Button>
      </div>
    </>
  )
}

export { PublicInviteReveal }
