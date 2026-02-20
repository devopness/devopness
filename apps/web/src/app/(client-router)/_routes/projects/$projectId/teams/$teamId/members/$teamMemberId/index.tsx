import { ResourceDetails } from '@components/Resources/Details'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Team Member Details - Devopness',
      name: 'description',
      content: 'Manage your project team member.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/members/$teamMemberId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ResourceDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
