import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RoleSummary } from './-components/RoleSummary'

const headMetadata = {
  meta: [
    {
      title: 'Organization Roles List - Devopness',
      name: 'description',
      content: 'View all roles for this organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/roles/')({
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

  return <RoleSummary urlSlug={urlSlug} />
}
