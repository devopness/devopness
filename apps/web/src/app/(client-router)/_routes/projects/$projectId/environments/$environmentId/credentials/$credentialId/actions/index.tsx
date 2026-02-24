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
      content: 'View actions history for a specific credential.',
    },
  ],
}

function CredentialActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, credentialId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/credentials/$credentialId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="credentials"
      resourceId={credentialId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/$credentialId/actions/'
)({
  component: CredentialActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
