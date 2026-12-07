import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { Details } from './-components/Details'

const headMetadata = {
  meta: [
    {
      title: 'Personal Access Token Details - Devopness',
      name: 'description',
      content: 'View details of your personal access token.',
    },
  ],
}

export const Route = createFileRoute(
  '/profile/personal-access-tokens/$personalAccessTokenId/'
)({
  component: () => {
    return <Details />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
