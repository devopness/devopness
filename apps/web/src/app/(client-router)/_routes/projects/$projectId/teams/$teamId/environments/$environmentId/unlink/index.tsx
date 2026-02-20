import { useAuth } from '@clerk/clerk-react'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { UnlinkTeamFromEnvironment } from './-components/Unlink'

const headMetadata = {
  meta: [
    {
      title: 'Environment Unlink - Devopness',
      name: 'description',
      content: 'Remove an environment from your project team.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/environments/$environmentId/unlink/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <UnlinkTeamFromEnvironment />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
