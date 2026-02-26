import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { UnlinkForm } from './-components/UnlinkForm'

const headMetadata = {
  meta: [
    {
      title: 'Unlink Resource - Devopness',
      name: 'description',
      content: 'Unlink a resource from another resource.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/$resourceType/$resourceId/linked-resources/$parentResourceType/$parentResourceId/unlink/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const params = useParams({
      from: '/projects/$projectId/environments/$environmentId/$resourceType/$resourceId/linked-resources/$parentResourceType/$parentResourceId/unlink/',
    })

    if (!isLoaded) return <LoadingForm />

    return <UnlinkForm {...params} />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
