import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'

const headMetadata = {
  meta: [
    {
      title: 'Project Team List - Devopness',
      name: 'description',
      content: 'View your project teams.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/teams/')({
  component: () => {
    return <ResourcesSummary resourceType="teams" />
  },
  head: () => headMetadata,
})
