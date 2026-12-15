import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { Revoke } from './-components/Revoke'

const headMetadata = {
  meta: [
    {
      title: 'Connected App Revoke - Devopness',
      name: 'description',
      content: 'Revoke an app connected to your Devopness account.',
    },
  ],
}

export const Route = createFileRoute(
  '/profile/connected-apps/$clientId/revoke/'
)({
  component: () => {
    return <Revoke />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
