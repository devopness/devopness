import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { ViewDetailsLoading } from 'src/components/ViewDetails/Loading'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Teams Invitations - Devopness',
      name: 'description',
      content: 'Manage your teams invitations on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/profile/teams/invitations/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ResourcesSummary resourceType="user-team-invitations" />
  },
  head: () => headMetadata,
})
