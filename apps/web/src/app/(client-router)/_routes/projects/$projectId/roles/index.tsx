import { ResourcesSummary } from '@components/ResourcesSummary'
import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Project Roles List - Devopness',
      name: 'description',
      content: 'View your project roles.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/roles/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <ResourcesSummary resourceType="roles" />
  },
  head: () => headMetadata,
})
