import { createFileRoute } from '@tanstack/react-router'
import LoadStarship from 'src/app/_components/LoadStarship'
import { useAuth } from 'src/services/clerk/auth'

import { PersonalAccessTokensSummary } from './-components/Summary'

const headMetadata = {
  meta: [
    {
      title: 'Personal Access Tokens - Devopness',
      name: 'description',
      content: 'Manage your personal access tokens on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/profile/personal-access-tokens/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadStarship />
    }

    return <PersonalAccessTokensSummary />
  },
  head: () => headMetadata,
})
