import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialForm } from '../../-components/CredentialForm'

export const Route = createFileRoute(
  '/@{$urlSlug}/credentials/$credentialId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug, credentialId } = Route.useParams()

    if (!isLoaded) return <LoadingForm />

    return (
      <CredentialForm
        organizationId={urlSlug}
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
