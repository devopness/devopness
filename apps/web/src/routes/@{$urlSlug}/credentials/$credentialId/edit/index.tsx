import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialForm } from '../../-components/CredentialForm'

export const Route = createFileRoute(
  '/@{$urlSlug}/credentials/$credentialId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug, credentialId } = Route.useParams()

    if (!isLoaded) return <FormLoading />

    return (
      <CredentialForm
        organizationId={urlSlug}
        credentialId={credentialId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Edit Credential - Devopness' }],
  }),
  params: {
    parse: parseParams,
  },
})
