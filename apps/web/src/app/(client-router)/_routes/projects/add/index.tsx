import { createFileRoute } from '@tanstack/react-router'

import ProjectForm from './-components/ProjectForm'

const headMetadata = {
  meta: [
    {
      title: 'Project Add - Devopness',
      name: 'description',
      content: 'Add a new project.',
    },
  ],
}

export const Route = createFileRoute('/projects/add/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  return <ProjectForm />
}
