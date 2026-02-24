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
      content: 'View actions history for a specific server.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific Server Actions.
 *
 * TODO: See cleanup notes in servers/actions/index.tsx
 */
function ServerActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, serverId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/$serverId/actions/',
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
      resourceId={serverId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/actions/'
)({
  params: { parse: parseParams },
  component: ServerActionsWrapper,
  head: () => headMetadata,
})
