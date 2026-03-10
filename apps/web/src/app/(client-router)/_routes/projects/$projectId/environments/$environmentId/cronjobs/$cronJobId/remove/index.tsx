import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useCronJob } from 'src/services/hooks/cronjobs/cronjob'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, cronJobId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useCronJob(int(cronJobId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="cronjobs"
        collectionId={cronJobId}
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
              int(_payload.resourceId) ?? int(cronJobId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/cronjobs`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/cronjobs`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Cron Job - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
