import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useEnvironment } from 'src/services/hooks/environment'

const headMetadata = {
  meta: [
    {
      title: 'Remove Environment - Devopness',
      name: 'description',
      content: 'Remove an environment from your project.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/remove/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/remove/',
  })
  const {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useEnvironment(environmentId)

  const environmentResourceContext = {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove: (
      _payload: { resourceId: string | number },
      _onSuccess: (response: unknown) => void,
      _onError?: (response: unknown) => void
    ) => {
      return remove(
        { resourceId: environmentId },
        (response) => {
          _onSuccess?.(response)
        },
        (error) => {
          _onError?.(error)
        }
      )
    },
  }

  if (!isLoaded) return <LoadingForm />

  /**
   * Redirects to the project-level environments list after a successful removal.
   */
  const getEnvironmentSuccessRedirect = () =>
    `/projects/${projectId}/environments`

  return (
    <RemoveResourceForm
      collection="environments"
      collectionId={environmentId}
      resourceContext={environmentResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}`}
      successRedirect={getEnvironmentSuccessRedirect}
    />
  )
}
