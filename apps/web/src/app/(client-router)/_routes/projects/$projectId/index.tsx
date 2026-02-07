import { createFileRoute } from '@tanstack/react-router'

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
})

function RouteComponent() {
  return <ProjectDashboard />
}
