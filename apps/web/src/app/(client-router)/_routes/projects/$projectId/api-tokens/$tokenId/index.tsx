import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApiTokenDetails } from './-components/Details'

const headMetadata = {
  meta: [
    {
      title: 'Project API Token Details - Devopness',
      name: 'description',
      content: 'View your project API token details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/api-tokens/$tokenId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ApiTokenDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
