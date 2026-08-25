import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { useAuth } from 'src/services/clerk/auth'

import { VariableRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/variables/$variableId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, serverId, variableId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/servers/$serverId/variables/$variableId/remove/',
    })

    if (!isLoaded) return <FormLoading />

    return (
      <VariableRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        serverId={serverId}
        variableId={variableId}
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Remove Variable - Devopness' }],
  }),
})
