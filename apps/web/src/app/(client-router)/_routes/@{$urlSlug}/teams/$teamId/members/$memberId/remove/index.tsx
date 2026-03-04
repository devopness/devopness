import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamMemberRemove } from '../../../-components/TeamMemberRemove'

const headMetadata = {
  meta: [
    {
      title: 'Remove Team Member - Devopness',
      name: 'description',
      content: 'Remove a member from the team.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/teams/$teamId/members/$memberId/remove/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { memberId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <TeamMemberRemove memberId={memberId} />
}
