import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApiTokenRotateForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Project API Token Rotate - Devopness',
      name: 'description',
      content: 'Rotate your project API token.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/api-tokens/$tokenId/rotate/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, tokenId } = useParams({
      from: '/projects/$projectId/api-tokens/$tokenId/rotate/',
    })

    if (!isLoaded) {
      return <FormLoading />
    }

    return (
      <ApiTokenRotateForm
        projectId={Number(projectId)}
        tokenId={tokenId}
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
