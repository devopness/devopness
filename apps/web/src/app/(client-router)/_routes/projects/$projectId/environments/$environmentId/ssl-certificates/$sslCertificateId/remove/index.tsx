import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useSslCertificate } from 'src/services/hooks/sslCertificates/sslCertificate'
import int from 'src/utils/int'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssl-certificates/$sslCertificateId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, sslCertificateId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/ssl-certificates/$sslCertificateId/remove/',
    })
    const {
      data,
      error,
      isError,
      isLoading,
      isSubmitting,
      isValidating,
      remove,
    } = useSslCertificate(int(sslCertificateId))

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceForm
        collection="ssl-certificates"
        collectionId={sslCertificateId}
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
              int(_payload.resourceId) ?? int(sslCertificateId)
            if (resolvedResourceId === undefined) return

            remove({ resourceId: resolvedResourceId }, onSuccess, onError)
          },
        }}
        confirmationStepConfig={{
          showLinkedResourcesTable: true,
        }}
        resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}`}
        cancelRedirect={`/projects/${projectId}/environments/${environmentId}/ssl-certificates`}
        fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/ssl-certificates`}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove SSL Certificate - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
