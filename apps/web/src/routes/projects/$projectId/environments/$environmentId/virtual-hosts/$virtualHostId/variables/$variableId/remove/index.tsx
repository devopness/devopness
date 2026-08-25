import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { useAuth } from 'src/services/clerk/auth'

import { VariableRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/variables/$variableId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, virtualHostId, variableId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/variables/$variableId/remove/',
    })

    if (!isLoaded) return <FormLoading />

    return (
      <VariableRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        virtualHostId={virtualHostId}
        variableId={variableId}
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Remove Variable - Devopness' }],
  }),
})
