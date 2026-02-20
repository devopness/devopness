import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApiTokenRevokeForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Project API Token Revoke - Devopness',
      name: 'description',
      content: 'Revoke your project API token.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/api-tokens/$tokenId/revoke/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <ApiTokenRevokeForm />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
