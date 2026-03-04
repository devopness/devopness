import { UnlinkTeamForm } from '@components/Teams/UnlinkForm'
import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Project from Team - Devopness',
      name: 'description',
      content: 'Unlink a project from your team.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/projects/$projectId/unlink/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug, teamId, projectId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <UnlinkTeamForm
      context="TEAM_TO_RESOURCE"
      resourceLevel="PROJECT"
      urlSlug={urlSlug}
      teamId={teamId}
      projectId={projectId}
    />
  )
}
