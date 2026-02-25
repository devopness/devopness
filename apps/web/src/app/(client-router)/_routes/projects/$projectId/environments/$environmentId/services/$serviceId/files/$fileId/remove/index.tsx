import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/files/$fileId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/services/$serviceId/files/$fileId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceContent
        projectId={projectId}
        collection="environments"
        collectionId={environmentId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Configuration File - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
