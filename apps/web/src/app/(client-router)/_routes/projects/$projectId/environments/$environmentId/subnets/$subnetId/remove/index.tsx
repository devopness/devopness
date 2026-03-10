import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/$subnetId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, subnetId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/subnets/$subnetId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useSubnet(int(subnetId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="subnets"
        collectionId={subnetId}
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
            const resolvedResourceId = int(_payload.resourceId) ?? int(subnetId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/subnets`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/subnets`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Subnet - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
