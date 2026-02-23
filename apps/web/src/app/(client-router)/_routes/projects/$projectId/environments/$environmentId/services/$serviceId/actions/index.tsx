import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Service Actions - Devopness',
      name: 'description',
      content: 'View actions history for a specific service.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific Service Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function ServiceActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, serviceId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/services/$serviceId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="services"
      resourceId={serviceId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/actions/'
)({
  params: { parse: parseParams },
  component: ServiceActionsWrapper,
  head: () => headMetadata,
})
