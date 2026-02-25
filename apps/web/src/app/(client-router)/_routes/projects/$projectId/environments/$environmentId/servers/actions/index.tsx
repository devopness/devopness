import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Server Actions - Devopness',
      name: 'description',
      content: 'View actions history for servers.',
    },
  ],
}

/**
 * TanStack Router wrapper for Servers Actions.
 *
 * Passes params as props to ActionsSummary instead of relying on Reach Router context.
 *
 * TODO (Final cleanup): Remove the @reach/router useParams fallback inside
 * src/components/ResourceSummary/Actions once all callers pass props explicitly.
 */
function ServersActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="servers"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/actions/'
)({
  params: { parse: parseParams },
  component: ServersActionsWrapper,
  head: () => headMetadata,
})
