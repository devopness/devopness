import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'SSH Key Actions - Devopness',
      name: 'description',
      content: 'View actions history for a specific SSH key.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific SSH Key Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function SshKeyActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, sshKeyId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="ssh-keys"
      resourceId={sshKeyId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/actions/'
)({
  component: SshKeyActionsWrapper,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
