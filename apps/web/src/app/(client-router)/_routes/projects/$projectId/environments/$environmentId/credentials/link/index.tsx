import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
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
    return <LoadingForm />
  }

  return (
    <LinkCredentialToEnvironmentForm
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
