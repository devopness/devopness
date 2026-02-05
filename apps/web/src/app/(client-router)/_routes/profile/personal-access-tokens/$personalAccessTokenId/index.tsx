import { createFileRoute } from '@tanstack/react-router'

import { Details } from './-components/Details'

export const Route = createFileRoute(
  '/profile/personal-access-tokens/$personalAccessTokenId/'
)({
  component: () => {
    return <Details />
  },
})
