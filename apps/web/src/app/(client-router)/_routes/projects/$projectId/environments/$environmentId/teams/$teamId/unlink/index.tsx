import { UnlinkTeamForm } from '@components/Teams/UnlinkForm'
import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Team from Environment - Devopness',
      name: 'description',
      content: 'Unlink a team from your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/teams/$teamId/unlink/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, teamId } = Route.useParams()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return (
      <UnlinkTeamForm
        context="RESOURCE_TO_TEAM"
        resourceLevel="ENVIRONMENT"
        projectId={projectId}
        environmentId={environmentId}
        teamId={teamId}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
