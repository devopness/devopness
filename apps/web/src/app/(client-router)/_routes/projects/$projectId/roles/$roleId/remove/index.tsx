import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/roles/$roleId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, roleId } = useParams({
      from: '/projects/$projectId/roles/$roleId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceContent
        projectId={projectId}
        collection="roles"
        collectionId={roleId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Role - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
