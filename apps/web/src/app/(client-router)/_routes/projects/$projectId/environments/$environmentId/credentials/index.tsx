import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Credentials List - Devopness',
      name: 'description',
      content: 'View your environment credentials.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ResourcesSummary resourceType="credentials" />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
