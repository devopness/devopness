import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Network Rules List - Devopness',
      name: 'description',
      content: 'View your environment network rules.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ResourcesSummary resourceType="network-rules" />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
