import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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

    if (!isLoaded) return <FormLoading />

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
