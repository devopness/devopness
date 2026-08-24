import { useMemo } from 'react'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useTeamInvitation } from 'src/services/hooks/userTeamInvitations/userTeamInvitation'

interface InvitationRejectFormProps {
  invitationId: string
}

function InvitationRejectForm({ invitationId }: InvitationRejectFormProps) {
  const searchParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  )

  const teamName = searchParams.get('team') ?? ''
  const resourceName = teamName || 'this team'
  const confirmationFieldName = 'teamName'

  const { reject, isMutating } = useTeamInvitation()
  const invitationResourceContext = {
    data: {
      name: resourceName,
    },
    error: undefined,
    isError: false,
    isLoading: false,
    isSubmitting: isMutating,
    isValidating: false,
    remove: (
      _payload: { teamInvitationId?: string | number },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => reject(invitationId, onSuccess, onError),
  }

  return (
    <RemoveResourceForm
      collection="user-team-invitations"
      collectionId={invitationId}
      notificationOperation="reject"
      cancelRedirect="/profile/teams/invitations"
      fallbackRedirect="/profile/teams/invitations"
      confirmationResourceNameResolver={() => resourceName}
      resourceContext={invitationResourceContext}
      confirmationStepConfig={{
        confirmationActionVerb: 'reject',
        confirmationActionNoun: 'rejection',
        confirmationFieldName,
        promptResourceLabel: 'team',
        resourceLabel: resourceName,
        customDangerMessage:
          'Rejecting this invitation is permanent. You will need a new invitation to join this team in the future.',
      }}
    />
  )
}

export { InvitationRejectForm }
