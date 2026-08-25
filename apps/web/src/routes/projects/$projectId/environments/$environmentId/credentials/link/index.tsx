import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { LinkCredentialToEnvironmentForm } from './-components/LinkCredentialToEnvironmentForm'

const headMetadata = {
  meta: [
    {
      title: 'Link Credential to Environment - Devopness',
      name: 'description',
      content: 'Link a credential to your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/link/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId } = Route.useParams()

  if (!isLoaded) {
    return <FormLoading />
  }

  return (
    <LinkCredentialToEnvironmentForm
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
