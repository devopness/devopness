import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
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
    return <LoadingForm />
  }

  return (
    <TeamForm
      urlSlug={urlSlug}
      teamId={teamId}
      mode="edit"
    />
  )
}
