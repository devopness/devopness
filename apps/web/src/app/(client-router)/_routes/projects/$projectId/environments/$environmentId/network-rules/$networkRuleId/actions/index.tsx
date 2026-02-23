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
      content: 'View actions history for a specific network rule.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific Network Rule Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function NetworkRuleActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, networkRuleId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/actions/',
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
      resourceId={networkRuleId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/actions/'
)({
  component: NetworkRuleActionsWrapper,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
