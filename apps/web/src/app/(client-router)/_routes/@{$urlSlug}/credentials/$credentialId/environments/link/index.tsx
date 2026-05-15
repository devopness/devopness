import { createFileRoute } from '@tanstack/react-router'
import { LinkCredentialForm } from 'src/components/Credentials/LinkForm'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Link Credential to Environment - Devopness',
      name: 'description',
      content: 'Link a credential to an environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/@{$urlSlug}/credentials/$credentialId/environments/link/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug, credentialId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <LinkCredentialForm
      credentialId={credentialId}
      urlSlug={urlSlug}
    />
  )
}
