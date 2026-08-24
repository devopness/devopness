import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useTeamInvitation } from 'src/services/hooks/teams/teamInvitation'

const headMetadata = {
  meta: [
    {
      title: 'Remove Team Invitation - Devopness',
      name: 'description',
      content: 'Remove an existing team invitation.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/invitations/$invitationId/remove/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { invitationId, teamId, urlSlug } = Route.useParams()

  const {
    data: teamInvitation,
    error,
    isError,
    isLoading,
    isMutating,
    isValidating,
    remove,
  } = useTeamInvitation({
    teamInvitationId: invitationId,
    teamId,
  })

  const teamInvitationContext = {
    data: teamInvitation,
    error,
    isError,
    isLoading,
    isSubmitting: isMutating,
    isValidating,
    remove: (
      _payload: { teamInvitationId?: string | number },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      remove(
        {
          teamInvitationId: invitationId,
        },
        onSuccess,
        onError
      )
    },
  }

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <RemoveResourceForm
      collection="invitations"
      collectionId={invitationId}
      resourceContext={teamInvitationContext}
      confirmationResourceNameResolver={({ resource }) => {
        const invitationType = resource as
          | {
              type?: string | undefined
            }
          | undefined
        return invitationType?.type === 'public' ? 'Public' : undefined
      }}
      fallbackRedirect={`/@${urlSlug}/teams/${teamId}#invitations`}
      cancelRedirect={`/@${urlSlug}/teams/${teamId}#invitations`}
      resourceBaseUrl={`/@${urlSlug}/teams/${teamId}/invitations`}
    />
  )
}
