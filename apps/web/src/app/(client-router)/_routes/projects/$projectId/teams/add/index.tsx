import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import NewTeamForm from './-components/NewTeam'

const headMetadata = {
  meta: [
    {
      title: 'Project Team Add - Devopness',
      name: 'description',
      content: 'Add new project team.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/teams/add/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <NewTeamForm />
  },
  head: () => headMetadata,
})
