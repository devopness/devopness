import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { VirtualHostDetails } from '../-components/VirtualHostDetails'

const headMetadata = {
  meta: [
    {
      title: 'Virtual Host Details - Devopness',
      name: 'description',
      content: 'View your virtual host details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <VirtualHostDetails />
  },
  head: () => headMetadata,
})
