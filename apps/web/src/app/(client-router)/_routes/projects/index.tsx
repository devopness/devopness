import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'

const headMetadata = {
  meta: [
    {
      title: 'Projects List - Devopness',
      name: 'description',
      content: 'View your projects.',
    },
  ],
}

export const Route = createFileRoute('/projects/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  return <ResourcesSummary resourceType="projects" />
}
