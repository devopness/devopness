import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { NetworkForm } from '../-components/NetworkForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/networks/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <NetworkForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      {
        title: 'Add Network - Devopness',
      },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
