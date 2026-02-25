import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { PipelineRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, applicationId, pipelineId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <PipelineRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        resourceDetailsUrl={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`}
        pipelineId={pipelineId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Pipeline - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
