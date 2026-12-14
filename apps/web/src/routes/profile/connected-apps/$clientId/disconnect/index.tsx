import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { Disconnect } from './-components/Disconnect'

const headMetadata = {
  meta: [
    {
      title: 'Disconnect App - Devopness',
      name: 'description',
      content: 'Disconnect an app from your Devopness account.',
    },
  ],
}

export const Route = createFileRoute(
  '/profile/connected-apps/$clientId/disconnect/'
)({
  component: () => {
    return <Disconnect />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
