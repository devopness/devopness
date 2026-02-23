import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'SSL Certificate Actions - Devopness',
      name: 'description',
      content: 'View actions history for a specific SSL certificate.',
    },
  ],
}

/**
 * TanStack Router wrapper for specific SSL Certificate Actions.
 *
 * TODO (Phase 5B): See cleanup notes in services/actions/index.tsx
 */
function SslCertificateActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, sslCertificateId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/ssl-certificates/$sslCertificateId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  // Pass params as props to ActionsSummary
  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="ssl-certificates"
      resourceId={sslCertificateId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssl-certificates/$sslCertificateId/actions/'
)({
  component: SslCertificateActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
