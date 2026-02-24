import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialForm } from '../../-components/CredentialForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/$credentialId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, credentialId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/credentials/$credentialId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <CredentialForm
        projectId={projectId}
        environmentId={environmentId}
        credentialId={credentialId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit Credential - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
