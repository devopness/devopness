import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { RunPipelineForm } from 'src/components/Pipelines/RunForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/$subnetId/$operationName/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, subnetId, operationName } = useParams({
      from: '/projects/$projectId/environments/$environmentId/subnets/$subnetId/$operationName/',
    })

    if (!isLoaded) return <FormLoading />

    const resourceDetailsUrl = `/projects/${projectId}/environments/${environmentId}/subnets/${subnetId}`

    return (
      <RunPipelineForm
        projectId={projectId}
        environmentId={environmentId}
        resourceTypePlural="subnets"
        resourceId={subnetId}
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
