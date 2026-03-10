import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useNetwork } from 'src/services/hooks/networks/network'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/$networkId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, networkId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/networks/$networkId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useNetwork(int(networkId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="networks"
        collectionId={networkId}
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
              int(_payload.resourceId) ?? int(networkId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/networks`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/networks`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Network - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
