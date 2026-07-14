import { ViewDetailsLoading } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { ResourceDetails } from 'src/components/Resources/Details'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) return <ViewDetailsLoading />

    return <ResourceDetails />
  },
  head: () => ({
    meta: [
      { title: 'Pipeline Details - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
