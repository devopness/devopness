import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { NetworkDetails } from '../-components/NetworkDetails'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/$networkId/'
)({
  component: () => {
    return <NetworkDetails />
  },
  head: () => ({
    meta: [
      {
        title: 'Network Details - Devopness',
      },
    ],
  }),
  params: { parse: parseParams },
})
