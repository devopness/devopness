import { createFileRoute } from '@tanstack/react-router'
import { UnlinkCredentialForm } from 'src/components/Credentials/UnlinkForm'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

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
  '/@{$urlSlug}/credentials/$credentialId/environments/$environmentId/unlink/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug, credentialId, environmentId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <UnlinkCredentialForm
      credentialId={credentialId}
      environmentId={environmentId}
      urlSlug={urlSlug}
    />
  )
}
