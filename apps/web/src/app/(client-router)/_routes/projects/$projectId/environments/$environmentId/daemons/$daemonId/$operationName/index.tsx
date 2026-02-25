import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RunPipelineForm } from 'src/components/Pipelines/RunForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/$daemonId/$operationName/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, daemonId, operationName } = useParams({
      from: '/projects/$projectId/environments/$environmentId/daemons/$daemonId/$operationName/',
    })

    if (!isLoaded) return <LoadingForm />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/daemons/${daemonId}`

    return (
      <RunPipelineForm
        projectId={projectId}
        environmentId={environmentId}
        resourceTypePlural="daemons"
        resourceId={daemonId}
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
