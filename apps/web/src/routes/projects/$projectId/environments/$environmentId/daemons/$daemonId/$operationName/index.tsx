import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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

    if (!isLoaded) return <FormLoading />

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
    meta: [{ title: 'Run Pipeline - Devopness' }],
  }),
  params: { parse: parseParams },
})
