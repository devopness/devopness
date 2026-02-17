import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentTeamUnlinkForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Team from Environment - Devopness',
      name: 'description',
      content: 'Unlink a team from your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/teams/$teamId/unlink/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <EnvironmentTeamUnlinkForm />
  },
  head: () => headMetadata,
})
