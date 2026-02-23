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
      content: 'View actions history for a specific cron job.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific Cron Job Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function CronJobActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, cronJobId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/actions/',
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
      resourceId={cronJobId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/actions/'
)({
  component: CronJobActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
