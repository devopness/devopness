import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialForm } from '../-components/CredentialForm'

export const Route = createFileRoute('/@{$urlSlug}/credentials/add/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug } = Route.useParams()

    if (!isLoaded) return <FormLoading />

    return (
      <CredentialForm
        organizationId={urlSlug}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Add Credential - Devopness' }],
  }),
  params: {
    parse: parseParams,
  },
})
