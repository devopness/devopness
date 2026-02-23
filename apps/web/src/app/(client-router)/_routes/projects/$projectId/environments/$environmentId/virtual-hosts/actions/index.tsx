import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Virtual Host Actions - Devopness',
      name: 'description',
      content: 'View actions history for virtual hosts.',
    },
  ],
}

/**
 * TanStack Router wrapper for Virtual Hosts Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function VirtualHostsActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/virtual-hosts/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="virtual-hosts"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/actions/'
)({
  component: VirtualHostsActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
