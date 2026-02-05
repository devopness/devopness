import { createFileRoute } from '@tanstack/react-router'
import { ProfileTokens } from 'src/pages/Profile/Tokens'

export const Route = createFileRoute(
  '/profile/personal-access-tokens/$personalAccessTokenId/revoke'
)({
  component: () => {
    return <ProfileTokens.Revoke />
  },
})
