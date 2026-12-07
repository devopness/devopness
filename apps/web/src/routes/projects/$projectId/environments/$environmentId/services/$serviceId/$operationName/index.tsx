import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { RunPipelineForm } from 'src/components/Pipelines/RunForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/$operationName/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, serviceId, operationName } = useParams({
      from: '/projects/$projectId/environments/$environmentId/services/$serviceId/$operationName/',
    })

    if (!isLoaded) return <FormLoading />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/services/${serviceId}`

    return (
      <RunPipelineForm
        projectId={projectId}
        environmentId={environmentId}
        resourceTypePlural="services"
        resourceId={serviceId}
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
