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
      content: 'View actions history for services.',
    },
  ],
}

/**
 * TanStack Router wrapper for Services Actions.
 *
 * Passes params as props to ActionsSummary instead of relying on Reach Router context.
 *
 * TODO (Final cleanup): Remove the @reach/router useParams fallback inside
 * src/components/ResourceSummary/Actions once all callers pass props explicitly.
 */
function ServicesActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/services/actions/',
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
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/actions/'
)({
  params: { parse: parseParams },
  component: ServicesActionsWrapper,
  head: () => headMetadata,
})
