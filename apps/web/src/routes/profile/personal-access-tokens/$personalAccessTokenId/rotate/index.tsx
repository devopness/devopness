import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { PersonalAccessTokenRotateForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Personal Access Token Rotate - Devopness',
      name: 'description',
      content: 'Rotate your personal access token.',
    },
  ],
}

export const Route = createFileRoute(
  '/profile/personal-access-tokens/$personalAccessTokenId/rotate/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { personalAccessTokenId } = useParams({
      from: '/profile/personal-access-tokens/$personalAccessTokenId/rotate/',
    })

    if (!isLoaded) {
      return <FormLoading />
    }

    return (
      <PersonalAccessTokenRotateForm
        personalAccessTokenId={personalAccessTokenId}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
