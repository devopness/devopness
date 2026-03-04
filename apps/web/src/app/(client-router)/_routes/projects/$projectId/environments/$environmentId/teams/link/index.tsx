import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { LinkTeamForm } from 'src/components/Teams/LinkForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Link Team to Environment - Devopness',
      name: 'description',
      content: 'Link a team to your environment with a specific role.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/teams/link/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return (
      <LinkTeamForm
        context="RESOURCE_TO_TEAM"
        resourceLevel="ENVIRONMENT"
        projectId={projectId}
        environmentId={environmentId}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
