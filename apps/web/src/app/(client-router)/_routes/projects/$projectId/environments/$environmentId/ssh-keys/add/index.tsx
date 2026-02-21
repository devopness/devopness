import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SshKeyForm } from '../-components/SshKeyForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/ssh-keys/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <SshKeyForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Add SSH Key - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
