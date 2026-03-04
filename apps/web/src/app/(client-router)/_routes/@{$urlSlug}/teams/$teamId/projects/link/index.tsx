import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { LinkTeamForm } from 'src/components/Teams/LinkForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Link Project to Team - Devopness',
      name: 'description',
      content: 'Link a project to your team with a specific role.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/projects/link/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug, teamId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <LinkTeamForm
      context="TEAM_TO_RESOURCE"
      resourceLevel="PROJECT"
      urlSlug={urlSlug}
      teamId={teamId}
    />
  )
}
