import { UnlinkTeamForm } from '@components/Teams/UnlinkForm'
import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Team from Project - Devopness',
      name: 'description',
      content: 'Unlink a team from your project.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/unlink/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId, teamId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <UnlinkTeamForm
      context="RESOURCE_TO_TEAM"
      resourceLevel="PROJECT"
      projectId={projectId}
      teamId={teamId}
    />
  )
}
