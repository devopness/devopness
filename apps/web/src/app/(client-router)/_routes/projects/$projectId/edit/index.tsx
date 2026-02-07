import { createFileRoute } from '@tanstack/react-router'
import int from 'src/utils/int'

import ProjectEdit from './-components/ProjectEdit'

const headMetadata = {
  meta: [
    {
      title: 'Project Edit - Devopness',
      name: 'description',
      content: 'Edit your project details.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/edit/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { projectId } = Route.useParams()

  return <ProjectEdit projectId={int(projectId) as number} />
}
