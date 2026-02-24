import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { VariableRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/variables/$variableId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, applicationId, variableId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/variables/$variableId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <VariableRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        applicationId={applicationId}
        variableId={variableId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Variable - Devopness' },
    ],
  }),
})
