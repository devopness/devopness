import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Network Actions - Devopness',
      name: 'description',
      content: 'View actions history for networks.',
    },
  ],
}

function NetworksActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/networks/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="networks"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/actions/'
)({
  params: { parse: parseParams },
  component: NetworksActionsWrapper,
  head: () => headMetadata,
})
