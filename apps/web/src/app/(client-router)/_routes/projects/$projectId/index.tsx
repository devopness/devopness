import { LoadStarship } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ProjectDashboard } from './-components/ProjectDashboard'

const headMetadata = {
  meta: [
    {
      title: 'Project Details - Devopness',
      name: 'description',
      content: 'View your project dashboard.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId } = Route.useParams()

  if (!isLoaded) {
    return <LoadStarship />
  }

  return <ProjectDashboard projectId={projectId} />
}
