import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamInvitationForm } from '../../-components/TeamInvitationForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Team Invitation - Devopness',
      name: 'description',
      content: 'Add a new team invitation.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/invitations/add/'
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
    <TeamInvitationForm
      urlSlug={urlSlug}
      teamId={teamId}
    />
  )
}
