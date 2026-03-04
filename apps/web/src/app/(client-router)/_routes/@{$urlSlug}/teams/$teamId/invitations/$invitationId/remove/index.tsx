import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamInvitationRemove } from '../../../-components/TeamInvitationRemove'

const headMetadata = {
  meta: [
    {
      title: 'Remove Team Invitation - Devopness',
      name: 'description',
      content: 'Remove an existing team invitation.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/invitations/$invitationId/remove/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { invitationId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <TeamInvitationRemove invitationId={invitationId} />
}
