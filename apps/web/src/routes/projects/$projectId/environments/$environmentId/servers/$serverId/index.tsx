import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { ServerDetails } from '../-components/ServerDetails'

const headMetadata = {
  meta: [
    {
      title: 'Server Details - Devopness',
      name: 'description',
      content: 'View your server details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/'
)({
  component: ServerDetails,
  head: () => headMetadata,
  params: { parse: parseParams },
})
