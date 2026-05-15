import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CredentialDetails } from '../-components/CredentialDetails'

const headMetadata = {
  meta: [
    {
      title: 'Credential Details - Devopness',
      name: 'description',
      content: 'View your credential details.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/credentials/$credentialId/')(
  {
    component: () => {
      const { isLoaded } = useAuth()
      const { urlSlug, credentialId } = Route.useParams()

      if (!isLoaded) {
        return <ViewDetailsLoading />
      }

      return (
        <CredentialDetails
          credentialId={credentialId}
          organizationId={urlSlug}
        />
      )
    },
    head: () => headMetadata,
    params: {
      parse: parseParams,
    },
  }
)
