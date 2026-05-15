import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useCredential } from 'src/services/hooks/credentials/credential'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/@{$urlSlug}/credentials/$credentialId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug, credentialId } = Route.useParams()
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useCredential(int(credentialId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="credentials"
        collectionId={credentialId}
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
              int(_payload.resourceId) ?? int(credentialId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/@${urlSlug}/credentials`}
        cancelRedirect={`/@${urlSlug}/credentials/${credentialId}`}
        fallbackRedirect={`/@${urlSlug}/credentials/${credentialId}`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Credential - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
