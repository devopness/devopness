import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { TeamForm } from '../-components/TeamForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Team - Devopness',
      name: 'description',
      content: 'Create a team to group team members with shared access needs.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/teams/add/')({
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
    return <FormLoading />
  }

  return (
    <TeamForm
      urlSlug={urlSlug}
      mode="add"
    />
  )
}
