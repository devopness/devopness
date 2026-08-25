import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamForm } from '../../-components/TeamForm'

const headMetadata = {
  meta: [
    {
      title: 'Edit Team - Devopness',
      name: 'description',
      content: 'Update team settings and keep team members intact.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/teams/$teamId/edit/')({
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
    return <FormLoading />
  }

  return (
    <TeamForm
      urlSlug={urlSlug}
      teamId={teamId}
      mode="edit"
    />
  )
}
