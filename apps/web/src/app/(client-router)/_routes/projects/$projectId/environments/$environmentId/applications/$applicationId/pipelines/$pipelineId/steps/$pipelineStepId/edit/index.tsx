import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { PipelineStepForm } from 'src/components/Pipelines/StepForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/steps/$pipelineStepId/edit/'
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
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/steps/$pipelineStepId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    const pipelineDetailsUrl = `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipelines/${pipelineId}`

    return (
      <PipelineStepForm
        pipelineDetailsUrl={pipelineDetailsUrl}
        pipelineId={pipelineId}
        pipelineStepId={pipelineStepId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit Pipeline Step - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
