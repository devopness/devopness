import { UnlinkTeamForm } from '@components/Teams/UnlinkForm'
import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Environment from Team - Devopness',
      name: 'description',
      content: 'Unlink an environment from your team.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/environments/$environmentId/unlink/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug, teamId, environmentId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <UnlinkTeamForm
      context="TEAM_TO_RESOURCE"
      resourceLevel="ENVIRONMENT"
      urlSlug={urlSlug}
      teamId={teamId}
      environmentId={environmentId}
    />
  )
}
