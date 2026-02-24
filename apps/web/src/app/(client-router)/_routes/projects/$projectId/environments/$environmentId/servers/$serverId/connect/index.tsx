import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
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

  if (!isLoaded) return <LoadingForm />

  return (
    <ConnectForm
      projectId={projectId}
      environmentId={environmentId}
      serverId={serverId}
    />
  )
}
