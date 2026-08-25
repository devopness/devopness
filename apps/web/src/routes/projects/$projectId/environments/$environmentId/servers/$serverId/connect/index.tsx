import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ConnectForm } from '../../-components/ConnectForm'

const headMetadata = {
  meta: [
    {
      title: 'Connect Server - Devopness',
      name: 'description',
      content: 'Connect your server to Devopness.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/connect/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, serverId } = Route.useParams()
  const { isLoaded } = useAuth()

  if (!isLoaded) return <FormLoading />

  return (
    <ConnectForm
      projectId={projectId}
      environmentId={environmentId}
      serverId={serverId}
    />
  )
}
