import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialForm } from '../-components/CredentialForm'

export const Route = createFileRoute('/@{$urlSlug}/credentials/add/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { urlSlug } = Route.useParams()

    if (!isLoaded) return <LoadingForm />

    return (
      <CredentialForm
        organizationId={urlSlug}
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
