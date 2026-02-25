import { ResourceDetails } from '@components/Resources/Details'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Subnet Details - Devopness',
      name: 'description',
      content: 'View your subnet details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/$networkId/subnets/$subnetId/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ResourceDetails />
  },
  head: () => headMetadata,
})
