import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentTeamLinkForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Link Team to Environment - Devopness',
      name: 'description',
      content: 'Link a team to your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/teams/link/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <EnvironmentTeamLinkForm />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
