import { createFileRoute } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'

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
  params: {
    parse: parseParams,
  },
})
