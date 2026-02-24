import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { ServersSummary } from './-components/ServersSummary'

const headMetadata = {
  meta: [
    {
      title: 'Servers - Devopness',
      name: 'description',
      content: 'View and manage your servers.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/'
)({
  component: ServersSummary,
  head: () => headMetadata,
  params: { parse: parseParams },
})
