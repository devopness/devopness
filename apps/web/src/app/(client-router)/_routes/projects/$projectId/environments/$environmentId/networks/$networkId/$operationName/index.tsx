import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { RunPipelineForm } from 'src/components/Pipelines/RunForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/$networkId/$operationName/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, networkId, operationName } = useParams({
      from: '/projects/$projectId/environments/$environmentId/networks/$networkId/$operationName/',
    })

    if (!isLoaded) return <LoadingForm />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/networks/${networkId}`

    return (
      <RunPipelineForm
        projectId={projectId}
        environmentId={environmentId}
        resourceTypePlural="networks"
        resourceId={networkId}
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
