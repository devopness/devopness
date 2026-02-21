import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ServiceDetails } from '../-components/ServiceDetails'

const headMetadata = {
  meta: [
    {
      title: 'Service Details - Devopness',
      name: 'description',
      content: 'View your service details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ServiceDetails />
  },
  head: () => headMetadata,
})
