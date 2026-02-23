import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Network Rule Actions - Devopness',
      name: 'description',
      content: 'View actions history for network rules.',
    },
  ],
}

/**
 * TanStack Router wrapper for Network Rules Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function NetworkRulesActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/network-rules/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="network-rules"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/actions/'
)({
  component: NetworkRulesActionsWrapper,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
