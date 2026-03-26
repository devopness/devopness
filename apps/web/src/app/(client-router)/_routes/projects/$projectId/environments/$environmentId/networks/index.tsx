import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import { useNetworkSummary } from 'src/services/hooks/resourcesSummary/useNetworkSummary'

const headMetadata = {
  meta: [
    {
      title: 'Networks - Devopness',
      name: 'description',
      content: 'View your environment networks.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = Route.useParams()

    const networkSummary = useNetworkSummary({
      projectId,
      environmentId,
    })

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return (
      <ResourcesSummary
        resourceType="networks"
        {...networkSummary}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
