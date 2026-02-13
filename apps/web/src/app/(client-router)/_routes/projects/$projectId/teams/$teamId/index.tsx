import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { BannerNotFoundContent } from 'src/router/templates/BannerNotFound'
import { useAuth } from 'src/services/clerk/auth'

import { TeamDetails } from './-components/Details'

const headMetadata = {
  meta: [
    {
      title: 'Project Team Details - Devopness',
      name: 'description',
      content: 'Manage your project team.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/teams/$teamId/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <TeamDetails />
  },
  head: () => headMetadata,
  notFoundComponent: () => {
    return <BannerNotFoundContent />
  },
})
