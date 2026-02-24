import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { NetworkForm } from '../../-components/NetworkForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/$networkId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, networkId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/networks/$networkId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <NetworkForm
        projectId={projectId}
        environmentId={environmentId}
        networkId={networkId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      {
        title: 'Edit Network - Devopness',
      },
    ],
  }),
  params: { parse: parseParams },
})
