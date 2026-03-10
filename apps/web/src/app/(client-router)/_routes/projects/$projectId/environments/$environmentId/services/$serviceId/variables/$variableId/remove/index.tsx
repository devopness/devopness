import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ServiceVariableRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/variables/$variableId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, serviceId, variableId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/services/$serviceId/variables/$variableId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <ServiceVariableRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        serviceId={serviceId}
        variableId={variableId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Variable - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
