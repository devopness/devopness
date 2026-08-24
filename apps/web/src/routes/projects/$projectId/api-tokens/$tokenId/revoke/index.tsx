import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { Revoke } from './-components/Revoke'

const headMetadata = {
  meta: [
    {
      title: 'Project API Token Revoke - Devopness',
      name: 'description',
      content: 'Revoke your project API token.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/api-tokens/$tokenId/revoke/'
)({
  component: () => {
    return <Revoke />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
