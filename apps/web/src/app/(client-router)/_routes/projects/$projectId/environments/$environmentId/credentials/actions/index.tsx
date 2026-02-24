import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Credential Actions - Devopness',
      name: 'description',
      content: 'View actions history for credentials.',
    },
  ],
}

/**
 * TanStack Router wrapper for Credentials Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function CredentialsActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/credentials/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="credentials"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/actions/'
)({
  component: CredentialsActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
