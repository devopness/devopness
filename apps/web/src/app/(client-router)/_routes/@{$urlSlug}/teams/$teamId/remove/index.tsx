import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamRemove } from '../../-components/TeamRemove'

const headMetadata = {
  meta: [
    {
      title: 'Remove Team - Devopness',
      name: 'description',
      content: 'Remove a team from the organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/teams/$teamId/remove/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { teamId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <TeamRemove teamId={teamId} />
}
