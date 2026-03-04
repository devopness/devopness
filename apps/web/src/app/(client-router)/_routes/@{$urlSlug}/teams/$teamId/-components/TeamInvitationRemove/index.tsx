import { useParams } from '@tanstack/react-router'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'

interface TeamInvitationRemoveProps {
  invitationId: string
}

function TeamInvitationRemove({ invitationId }: TeamInvitationRemoveProps) {
  return (
    <RemoveResourceContent
      collection="invitations"
      collectionId={invitationId}
    />
  )
}

export { TeamInvitationRemove }
