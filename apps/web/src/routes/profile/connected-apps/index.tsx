import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from 'src/services/clerk/auth'

import { ConnectedAppsSummary } from './-components/ConnectedAppsSummary'

const headMetadata = {
  meta: [
    {
      title: 'Connected Apps - Devopness',
      name: 'description',
      content: 'Manage the apps connected to your Devopness account.',
    },
  ],
}

export const Route = createFileRoute('/profile/connected-apps/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadStarship />
    }

    return <ConnectedAppsSummary />
  },
  head: () => headMetadata,
})
