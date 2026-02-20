import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'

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
  params: {
    parse: parseParams,
  },
})
