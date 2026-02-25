import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { PipelineForm } from 'src/components/Pipelines/Form'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, applicationId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/pipelines/add/',
    })

    if (!isLoaded) return <LoadingForm />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`

    return (
      <PipelineForm
        resourceDetailsUrl={resourceDetailsUrl}
        resourceTypePlural="applications"
        resourceId={applicationId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Add Pipeline - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
