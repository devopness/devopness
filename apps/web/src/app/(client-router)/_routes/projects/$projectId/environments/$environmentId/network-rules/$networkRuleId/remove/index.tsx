import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useNetworkRule } from 'src/services/hooks/networkRules/networkRule'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, networkRuleId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/remove/',
    })
    const { data, error, isError, isLoading, isRemoving, remove } =
      useNetworkRule(int(networkRuleId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="network-rules"
        collectionId={networkRuleId}
        resourceContext={{
          data,
          error,
          isError,
          isLoading,
          isSubmitting: isRemoving,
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
            const resolvedResourceId =
              int(_payload.resourceId) ?? int(networkRuleId)
            if (resolvedResourceId === undefined) return

            remove(
              {
                resourceId: resolvedResourceId,
              },
              onSuccess as any,
              onError as any
            )
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/network-rules`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/network-rules`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Network Rule - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
