import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Cron Job Actions - Devopness',
      name: 'description',
      content: 'View actions history for cron jobs.',
    },
  ],
}

/**
 * TanStack Router wrapper for Cron Jobs Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function CronjobsActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/cronjobs/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="cronjobs"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/actions/'
)({
  component: CronjobsActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
