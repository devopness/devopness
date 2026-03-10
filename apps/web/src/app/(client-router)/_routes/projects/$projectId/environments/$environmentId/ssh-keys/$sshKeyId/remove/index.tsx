import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useSshKey from 'src/services/hooks/sshKey'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, sshKeyId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useSshKey(int(sshKeyId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="ssh-keys"
        collectionId={sshKeyId}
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
            const resolvedResourceId = int(_payload.resourceId) ?? int(sshKeyId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/ssh-keys`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/ssh-keys`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove SSH Key - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
