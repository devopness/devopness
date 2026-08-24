import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { LinkForm } from './-components/LinkForm'

const headMetadata = {
  meta: [
    {
      title: 'Link Resource - Devopness',
      name: 'description',
      content: 'Link a resource to another resource.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/$resourceType/$resourceId/linked-resources/link/$resourceTypeToBeLinked/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const params = useParams({
      from: '/projects/$projectId/environments/$environmentId/$resourceType/$resourceId/linked-resources/link/$resourceTypeToBeLinked/',
    })

    if (!isLoaded) return <LoadingForm />

    return <LinkForm {...params} />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
