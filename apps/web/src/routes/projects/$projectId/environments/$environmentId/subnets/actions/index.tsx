import { ViewDetailsLoading } from '@devopness/ui-react'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Subnet Actions - Devopness',
      name: 'description',
      content: 'View actions history for subnets.',
    },
  ],
}

function SubnetsActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/subnets/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="subnets"
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/actions/'
)({
  params: { parse: parseParams },
  component: SubnetsActionsWrapper,
  head: () => headMetadata,
})
