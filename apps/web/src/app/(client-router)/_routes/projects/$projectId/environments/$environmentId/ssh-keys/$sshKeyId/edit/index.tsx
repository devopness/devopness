import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SshKeyForm } from '../../-components/SshKeyForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, sshKeyId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <SshKeyForm
        projectId={projectId}
        environmentId={environmentId}
        sshKeyId={sshKeyId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit SSH Key - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
