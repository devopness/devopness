import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { ApiTokensSummary } from './-components/ApiTokensSummary'

const headMetadata = {
  meta: [
    {
      title: 'Project API Tokens - Devopness',
      name: 'description',
      content: 'View your project API tokens.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/api-tokens/')({
  component: () => <ApiTokensSummary />,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
