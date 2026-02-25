import { createFileRoute, useParams } from '@tanstack/react-router'
import { ActionsSummary } from 'src/components/ResourceSummary/Actions'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

function PipelineActionsWrapper() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, pipelineId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/actions/',
  })

  if (!isLoaded) return <ViewDetailsLoading />

  return (
    <ActionsSummary
      projectId={projectId}
      environmentId={environmentId}
      resourceType="pipelines"
      resourceId={pipelineId}
    />
  )
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/actions/'
)({
  component: PipelineActionsWrapper,
  head: () => ({
    meta: [
      { title: 'Pipeline Actions - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
