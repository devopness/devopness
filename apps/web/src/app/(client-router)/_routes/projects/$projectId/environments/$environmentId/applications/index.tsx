import { createFileRoute, useParams } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/',
    })

    if (!isLoaded) return null

    return (
      <ResourcesSummary
        projectId={projectId}
        environmentId={environmentId}
        resourceType="applications"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Applications - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
