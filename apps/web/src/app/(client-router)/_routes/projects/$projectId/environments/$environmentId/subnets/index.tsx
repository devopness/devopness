import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useSubnetSummary } from 'src/services/hooks/resourcesSummary/useSubnetSummary'

const headMetadata = {
  meta: [
    {
      title: 'Subnets - Devopness',
      name: 'description',
      content: 'View your environment subnets.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    const subnetSummary = useSubnetSummary({
      projectId,
      environmentId,
    })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        {...subnetSummary}
        resourceType="subnets"
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
