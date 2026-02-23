import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { NetworkRuleDetails } from '../-components/NetworkRuleDetails'

const headMetadata = {
  meta: [
    {
      title: 'Network Rule Details - Devopness',
      name: 'description',
      content: 'View your network rule details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <NetworkRuleDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
