import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { DaemonDetails } from '../-components/DaemonDetails'

const headMetadata = {
  meta: [
    {
      title: 'Daemon Details - Devopness',
      name: 'description',
      content: 'View your daemon details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/$daemonId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <DaemonDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
