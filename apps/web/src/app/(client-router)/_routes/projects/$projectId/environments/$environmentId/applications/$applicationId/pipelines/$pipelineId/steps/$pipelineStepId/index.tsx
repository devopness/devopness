import { createFileRoute } from '@tanstack/react-router'
import { ResourceDetails } from 'src/components/Resources/Details'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/steps/$pipelineStepId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) return <ViewDetailsLoading />

    return <ResourceDetails />
  },
  head: () => ({
    meta: [
      { title: 'Pipeline Step Details - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
