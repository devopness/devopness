import { createFileRoute } from '@tanstack/react-router'
import { UnlinkCredentialForm } from 'src/components/Credentials/UnlinkForm'
import { Container, FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Credential from Environment - Devopness',
      name: 'description',
      content: 'Unlink a credential from an environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/credentials/$credentialId/unlink/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId, credentialId, environmentId } = Route.useParams()
  const { data: project, isLoading: isProjectLoading } = useProject(projectId)

  if (!isLoaded || isProjectLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const urlSlug = project?.organization?.url_slug ?? ''
  const fallbackRoute = `/projects/${projectId}/environments/${environmentId}#credentials`

  return (
    <UnlinkCredentialForm
      credentialId={credentialId}
      environmentId={environmentId}
      urlSlug={urlSlug}
      fallbackRoute={fallbackRoute}
    />
  )
}
