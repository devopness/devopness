import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApplicationForm } from '../-components/ApplicationForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/add/',
    })

    if (!isLoaded) return <FormLoading />

    return (
      <ApplicationForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Add Application - Devopness' }],
  }),
  params: { parse: parseParams },
})
