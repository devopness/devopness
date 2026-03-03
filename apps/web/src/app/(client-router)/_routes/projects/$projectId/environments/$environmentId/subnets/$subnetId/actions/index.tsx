import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Subnet Actions - Devopness',
      name: 'description',
      content: 'View actions history for this subnet.',
    },
  ],
}

function SubnetActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, subnetId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/subnets/$subnetId/actions/',
  })

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="subnets"
      resourceId={subnetId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/$subnetId/actions/'
)({
  params: { parse: parseParams },
  component: SubnetActionsWrapper,
  head: () => headMetadata,
})
