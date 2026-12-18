import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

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
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { projectId } = Route.useParams()

  return (
    <ProjectEdit
      isEditRoute={true}
      projectId={projectId}
    />
  )
}
