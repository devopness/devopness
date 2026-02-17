import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'

const headMetadata = {
  meta: [
    {
      title: 'Project Environments - Devopness',
      name: 'description',
      content: 'View your project environments.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/environments/')({
  component: () => {
    return <ResourcesSummary resourceType="environments" />
  },
  head: () => headMetadata,
})
