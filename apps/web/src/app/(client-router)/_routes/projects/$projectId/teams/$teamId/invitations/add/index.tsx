import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { NewMember } from './-components/MembersNew'

const headMetadata = {
  meta: [
    {
      title: 'Team Invitation Add - Devopness',
      name: 'description',
      content: 'Invite a new member for your project team.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/invitations/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <NewMember />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
