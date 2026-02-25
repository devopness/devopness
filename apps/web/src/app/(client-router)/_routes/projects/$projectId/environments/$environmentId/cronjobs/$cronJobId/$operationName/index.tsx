import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RunPipelineForm } from 'src/components/Pipelines/RunForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/$operationName/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, cronJobId, operationName } = useParams({
      from: '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/$operationName/',
    })

    if (!isLoaded) return <LoadingForm />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/cronjobs/${cronJobId}`

    return (
      <RunPipelineForm
        projectId={projectId}
        environmentId={environmentId}
        resourceTypePlural="cronjobs"
        resourceId={cronJobId}
        operationName={operationName}
        resourceDetailsUrl={resourceDetailsUrl}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Run Pipeline - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
