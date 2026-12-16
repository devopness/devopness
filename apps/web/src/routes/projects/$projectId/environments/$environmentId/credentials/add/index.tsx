import { createFileRoute, useLocation } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'
import { Redirect } from 'src/utils/routerRedirect'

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

export function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId } = Route.useParams()
  const { data: project, isLoading: isProjectLoading } = useProject(projectId)
  const { search } = useLocation()

  if (!isLoaded || isProjectLoading) {
    return <FormLoading />
  }

  const urlSlug = project?.organization?.url_slug ?? ''

  return (
    <Redirect
      to={`/@${urlSlug}/credentials/add`}
      search={search as Record<string, unknown>}
      replace
    />
  )
}
