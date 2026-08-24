import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useTeam } from 'src/services/hooks/team'

const headMetadata = {
  meta: [
    {
      title: 'Remove Team - Devopness',
      name: 'description',
      content: 'Remove a team from the organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/teams/$teamId/remove/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { teamId, urlSlug } = Route.useParams()

  const {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useTeam(teamId)

  const teamResourceContext = {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove: (
      _payload: {
        resourceId?: string | number
        teamInvitationId?: string | number
        subResourceId?: string | number
        destroyServerDisk?: boolean
      },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      remove({ resourceId: teamId }, onSuccess, onError)
    },
  }

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <RemoveResourceForm
      collection="teams"
      collectionId={teamId}
      resourceContext={teamResourceContext}
      confirmationStepConfig={{
        showLinkedResourcesTable: true,
      }}
      resourceBaseUrl={`/@${urlSlug}/teams`}
      cancelRedirect={`/@${urlSlug}/teams`}
      fallbackRedirect={`/@${urlSlug}/teams`}
    />
  )
}
