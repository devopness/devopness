import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EditServerForm } from '../../-components/EditServerForm'

const headMetadata = {
  meta: [
    {
      title: 'Edit Server - Devopness',
      name: 'description',
      content: 'Edit your server configuration.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/edit/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, serverId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/$serverId/edit/',
  })

  if (!isLoaded) return <LoadingForm />

  return (
    <EditServerForm
      projectId={projectId}
      environmentId={environmentId}
      serverId={serverId}
    />
  )
}
