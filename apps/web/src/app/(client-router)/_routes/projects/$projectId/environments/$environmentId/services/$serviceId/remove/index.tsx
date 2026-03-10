import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useService from 'src/services/hooks/service'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, serviceId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/services/$serviceId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useService(int(serviceId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="services"
        collectionId={serviceId}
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
              int(_payload.resourceId) ?? int(serviceId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/services`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/services`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Service - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
