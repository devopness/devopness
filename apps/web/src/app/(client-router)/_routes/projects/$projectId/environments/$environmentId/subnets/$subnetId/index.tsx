import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SubnetDetails } from '../-components/SubnetDetails'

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
  '/projects/$projectId/environments/$environmentId/subnets/$subnetId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <SubnetDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
