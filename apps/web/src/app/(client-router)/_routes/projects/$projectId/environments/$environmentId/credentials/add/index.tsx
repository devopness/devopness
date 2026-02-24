import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialForm } from '../-components/CredentialForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/credentials/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <CredentialForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Add Credential - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
