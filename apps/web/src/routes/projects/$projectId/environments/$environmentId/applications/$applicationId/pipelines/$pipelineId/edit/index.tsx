import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { PipelineForm } from 'src/components/Pipelines/Form'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, applicationId, pipelineId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/$pipelineId/edit/',
    })

    if (!isLoaded) return <FormLoading />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`

    return (
      <PipelineForm
        resourceDetailsUrl={resourceDetailsUrl}
        resourceTypePlural="applications"
        resourceId={applicationId}
        pipelineId={pipelineId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Edit Pipeline - Devopness' }],
  }),
  params: { parse: parseParams },
})
