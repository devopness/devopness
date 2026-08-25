import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ServiceForm } from '../-components/ServiceForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/add/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/services/add/',
    })

    if (!isLoaded) return <FormLoading />

    return (
      <ServiceForm
        projectId={projectId}
        environmentId={environmentId}
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Add Service - Devopness' }],
  }),
})
