import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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

    if (!isLoaded) return <FormLoading />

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
