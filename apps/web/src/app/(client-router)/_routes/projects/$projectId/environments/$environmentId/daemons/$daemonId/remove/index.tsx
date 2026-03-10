import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useDaemon from 'src/services/hooks/daemon'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/$daemonId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, daemonId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/daemons/$daemonId/remove/',
    })
    const { data, error, isError, isLoading, isSubmitting, remove } = useDaemon(
      int(daemonId)
    )

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="daemons"
        collectionId={daemonId}
        resourceContext={{
          data,
          error,
          isError,
          isLoading,
          isSubmitting,
          isValidating: false,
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
            const resolvedResourceId = int(_payload.resourceId) ?? int(daemonId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/daemons`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/daemons`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Daemon - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
