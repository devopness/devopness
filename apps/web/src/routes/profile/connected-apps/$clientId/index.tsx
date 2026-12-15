import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { Details } from './-components/Details'

const headMetadata = {
  meta: [
    {
      title: 'Connected App Details - Devopness',
      name: 'description',
      content: 'View details of an app connected to your Devopness account.',
    },
  ],
}

export const Route = createFileRoute('/profile/connected-apps/$clientId/')({
  component: () => {
    return <Details />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
