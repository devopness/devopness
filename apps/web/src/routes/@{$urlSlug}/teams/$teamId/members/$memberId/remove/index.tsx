import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useTeamMember } from 'src/services/hooks/teams/teamMember'

const headMetadata = {
  meta: [
    {
      title: 'Remove Team Member - Devopness',
      name: 'description',
      content: 'Remove a member from the team.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/members/$memberId/remove/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { memberId, teamId, urlSlug } = Route.useParams()

  const {
    data: member,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useTeamMember(teamId, memberId)

  const teamMemberContext = {
    data: member,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove: (
      _payload: {
        resourceId?: string | number
        subResourceId?: string | number
      },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      remove(
        {
          resourceId: memberId,
          subResourceId: teamId,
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
      collection="members"
      collectionId={memberId}
      resourceContext={teamMemberContext}
      resourceBaseUrl={`/@${urlSlug}/teams/${teamId}`}
      cancelRedirect={`/@${urlSlug}/teams/${teamId}`}
      fallbackRedirect={`/@${urlSlug}/teams/${teamId}`}
    />
  )
}
