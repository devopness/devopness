import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'

const headMetadata = {
  meta: [
    {
      title: 'Archived Project Environments - Devopness',
      name: 'description',
      content: 'View your archived project environments.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/archived/'
)({
  component: () => {
    return <ResourcesSummary resourceType="environments" />
  },
  head: () => headMetadata,
})
