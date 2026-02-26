import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Server Target Actions - Devopness',
      name: 'description',
      content: 'View actions where this server was targeted.',
    },
  ],
}

/**
 * TanStack Router wrapper for Server Target Actions.
 * Shows actions where this server was a target (e.g., deploy targeted at specific servers).
 *
 * ActionsSummary detects "/targets" in `location.pathname` to set `isTargetActionsRoute = true`,
 * so no extra prop is needed here.
 */
function ServerActionsTargetsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, serverId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/$serverId/actions/targets/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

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
  '/projects/$projectId/environments/$environmentId/servers/$serverId/actions/targets/'
)({
  params: { parse: parseParams },
  component: ServerActionsTargetsWrapper,
  head: () => headMetadata,
})
