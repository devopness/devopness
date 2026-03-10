import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useVirtualHost } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, virtualHostId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useVirtualHost(int(virtualHostId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="virtual-hosts"
        collectionId={virtualHostId}
        resourceContext={{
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
            const resolvedResourceId =
              int(_payload.resourceId) ?? int(virtualHostId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/virtual-hosts`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/virtual-hosts`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Virtual Host - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
