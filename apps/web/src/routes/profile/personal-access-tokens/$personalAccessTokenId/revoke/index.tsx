import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { Revoke } from './-components/Revoke'

const headMetadata = {
  meta: [
    {
      title: 'Personal Access Token Revoke - Devopness',
      name: 'description',
      content: 'Revoke your personal access token.',
    },
  ],
}

export const Route = createFileRoute(
  '/profile/personal-access-tokens/$personalAccessTokenId/revoke/'
)({
  component: () => {
    return <Revoke />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
