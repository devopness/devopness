import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamMemberDetails } from '../../-components/TeamMemberDetails'

const headMetadata = {
  meta: [
    {
      title: 'Team Member Details - Devopness',
      name: 'description',
      content: 'View team member details.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/members/$memberId/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { teamId, memberId } = Route.useParams()

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <TeamMemberDetails
      teamId={teamId}
      memberId={memberId}
    />
  )
}
