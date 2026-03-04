import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamSummary } from './-components/TeamSummary'

const headMetadata = {
  meta: [
    {
      title: 'Organization Teams List - Devopness',
      name: 'description',
      content: 'View all teams for this organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/teams/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug } = Route.useParams()

  if (!isLoaded) {
    return <LoadStarship />
  }

  return <TeamSummary urlSlug={urlSlug} />
}
