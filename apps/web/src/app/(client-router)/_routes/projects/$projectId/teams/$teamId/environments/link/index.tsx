import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { LinkTeamToEnvironment } from './-components/Link'

const headMetadata = {
  meta: [
    {
      title: 'Environment Link - Devopness',
      name: 'description',
      content: 'Add new environment to your project team.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/environments/link/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <LinkTeamToEnvironment />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
