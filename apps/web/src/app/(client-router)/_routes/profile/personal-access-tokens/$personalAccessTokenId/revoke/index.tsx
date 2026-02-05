import { createFileRoute } from '@tanstack/react-router'

import { Revoke } from './-components/Revoke'

export const Route = createFileRoute(
  '/profile/personal-access-tokens/$personalAccessTokenId/revoke/'
)({
  component: () => {
    return <Revoke />
  },
})
