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
 * This removes the Reach Router dependency from TanStack Router routes.
 *
 * TODO (Phase 5B - Actions Migration):
 * Once Actions routes are properly migrated to TanStack Router:
 * 1. Remove the legacy ActionsSummary component from src/pages/Actions/
 * 2. Create a proper TanStack Router Actions component at:
 *    src/app/(client-router)/_routes/.../actions/-components/ActionsList.tsx
 * 3. Follow the standard migration pattern (similar to Services, SSH Keys, etc.)
 * 4. Remove this wrapper and use the new component directly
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
