import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamDetails } from '../-components/TeamDetails'

const headMetadata = {
  meta: [
    {
      title: 'Team Details - Devopness',
      name: 'description',
      content: 'View your team details.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/teams/$teamId/')({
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
    return <ViewDetailsLoading />
  }

  return (
    <TeamDetails
      urlSlug={urlSlug}
      teamId={teamId}
    />
  )
}
