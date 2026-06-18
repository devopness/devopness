import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import {
  RemoveResourceForm,
  type RemoveResourceSuccessRedirect,
} from 'src/components/Resources/Remove/RemoveResourceForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'

const headMetadata = {
  meta: [
    {
      title: 'Remove Project - Devopness',
      name: 'description',
      content: 'Remove a project from your organization.',
    },
  ],
}

type ProjectResourcePayload = {
  organization?: {
    url_slug?: string | null
  }
  name?: string
}

export const Route = createFileRoute('/projects/$projectId/remove/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId } = useParams({
    from: '/projects/$projectId/remove/',
  })
  const {
    data,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useProject(projectId)

  const projectResourceContext = {
    data: data
      ? {
          name: data.name,
          organization: data.organization
            ? { url_slug: data.organization?.url_slug }
            : undefined,
        }
      : undefined,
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
      return remove({ resourceId: projectId }, _onSuccess, _onError)
    },
  }

  if (!isLoaded) return <LoadingForm />

  /**
   * Redirects to the organization-level projects list after a successful removal.
   * Falls back to the app homepage when slug is unavailable.
   */
  const getProjectSuccessRedirect: RemoveResourceSuccessRedirect<
    ProjectResourcePayload
  > = ({ resource }) => {
    const organizationUrlSlug = resource?.organization?.url_slug

    return organizationUrlSlug
      ? `/@${organizationUrlSlug}/projects`
      : import.meta.env.VITE_DEVOPNESS_WEB_APP_HOMEPAGE
  }

  return (
    <RemoveResourceForm
      collection="projects"
      collectionId={projectId}
      resourceContext={projectResourceContext}
      cancelRedirect={`/projects/${projectId}`}
      successRedirect={getProjectSuccessRedirect}
    />
  )
}
