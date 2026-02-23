import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Daemon Actions - Devopness',
      name: 'description',
      content: 'View actions history for a specific daemon.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific Daemon Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function DaemonActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, daemonId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/daemons/$daemonId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="daemons"
      resourceId={daemonId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/$daemonId/actions/'
)({
  component: DaemonActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
