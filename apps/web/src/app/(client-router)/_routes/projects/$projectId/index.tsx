import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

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
  return <ProjectDashboard />
}
