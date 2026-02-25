import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { PipelineStepRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/steps/$pipelineStepId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const {
      projectId,
      environmentId,
      applicationId,
      pipelineId,
      pipelineStepId,
    } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/steps/$pipelineStepId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <PipelineStepRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        pipelineDetailsUrl={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipelines/${pipelineId}`}
        pipelineId={pipelineId}
        pipelineStepId={pipelineStepId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Pipeline Step - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
