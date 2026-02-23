import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Application Actions - Devopness',
      name: 'description',
      content: 'View actions history for a specific application.',
    },
  ],
}

function ApplicationActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, applicationId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="applications"
      resourceId={applicationId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/actions/'
)({
  component: ApplicationActionsWrapper,
  head: () => headMetadata,
  params: { parse: parseParams },
})
