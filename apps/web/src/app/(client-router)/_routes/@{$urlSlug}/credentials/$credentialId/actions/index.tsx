import { createFileRoute } from '@tanstack/react-router'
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
  const { urlSlug, credentialId } = Route.useParams()

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      resourceType="credentials"
      resourceId={credentialId}
    />
  )
}

export const Route = createFileRoute(
  '/@{$urlSlug}/credentials/$credentialId/actions/'
)({
  component: CredentialActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
