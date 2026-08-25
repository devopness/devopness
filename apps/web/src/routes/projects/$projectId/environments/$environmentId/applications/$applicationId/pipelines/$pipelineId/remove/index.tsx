import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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

    if (!isLoaded) return <FormLoading />

    return (
      <PipelineRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        applicationId={applicationId}
        pipelineId={pipelineId}
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Remove Pipeline - Devopness' }],
  }),
  params: { parse: parseParams },
})
