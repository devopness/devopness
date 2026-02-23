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
      content: 'View actions history for daemons.',
    },
  ],
}

/**
 * TanStack Router wrapper for Daemons Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function DaemonsActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/daemons/actions/',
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
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/actions/'
)({
  component: DaemonsActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
