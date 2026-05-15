import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'
import { Redirect } from 'src/utils/router-redirect'

const headMetadata = {
  meta: [
    {
      title: 'Add Credential - Devopness',
      name: 'description',
      content: 'Add a new credential.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/add/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId } = Route.useParams()
  const { data: project, isLoading: isProjectLoading } = useProject(projectId)

  if (!isLoaded || isProjectLoading) {
    return <LoadingForm />
  }

  const urlSlug = project?.organization?.url_slug ?? ''

  return (
    <Redirect
      to={`/@${urlSlug}/credentials/add`}
      replace
    />
  )
}
