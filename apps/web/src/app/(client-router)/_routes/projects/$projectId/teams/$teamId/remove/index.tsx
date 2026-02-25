import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/teams/$teamId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, teamId } = useParams({
      from: '/projects/$projectId/teams/$teamId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <RemoveResourceContent
        projectId={projectId}
        collection="teams"
        collectionId={teamId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Team - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
