import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EditTeam } from './-components/Edit'

const headMetadata = {
  meta: [
    {
      title: 'Project Team Edit - Devopness',
      name: 'description',
      content: 'Edit your project team.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <EditTeam />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
