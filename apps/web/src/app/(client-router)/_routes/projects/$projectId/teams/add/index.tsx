import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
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
    const { projectId } = useParams({
      from: '/projects/$projectId/teams/add/',
    })

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <NewTeamForm projectId={projectId} />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
