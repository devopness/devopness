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
      content: 'View actions history for SSH keys.',
    },
  ],
}

/**
 * TanStack Router wrapper for SSH Keys Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function SshKeysActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/ssh-keys/actions/',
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
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/actions/'
)({
  component: SshKeysActionsWrapper,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
