import { createFileRoute, useNavigate, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { ServerRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, serverId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/servers/$serverId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <ServerRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        serverId={serverId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Server - Devopness' },
    ],
  }),
})
