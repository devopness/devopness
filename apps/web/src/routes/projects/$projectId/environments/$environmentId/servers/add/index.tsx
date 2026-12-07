import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ServerForm } from '../-components/ServerForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Server - Devopness',
      name: 'description',
      content: 'Add a new server to your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/add/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId } = Route.useParams()
  const { isLoaded } = useAuth()

  if (!isLoaded) return <FormLoading />

  return (
    <ServerForm
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
