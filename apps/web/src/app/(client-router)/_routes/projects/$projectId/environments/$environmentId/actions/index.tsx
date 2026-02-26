import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Environment Actions - Devopness',
      name: 'description',
      content: 'View actions history for an environment.',
    },
  ],
}

/**
 * TanStack Router wrapper for environment-level Actions.
 * Shows all actions for the environment regardless of resource type.
 */
function EnvironmentActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/actions/'
)({
  params: { parse: parseParams },
  component: EnvironmentActionsWrapper,
  head: () => headMetadata,
})
