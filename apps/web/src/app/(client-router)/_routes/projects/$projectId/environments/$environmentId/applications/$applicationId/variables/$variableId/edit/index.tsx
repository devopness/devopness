import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { VariableForm } from '../../../../../-components/VariableForm'

const headMetadata = {
  meta: [
    {
      title: 'Edit Variable - Devopness',
      name: 'description',
      content: 'Edit your variable details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/variables/$variableId/edit/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, applicationId, variableId } =
    Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) return <LoadingForm />

  return (
    <VariableForm
      mode="edit"
      variableId={variableId}
      resourceId={applicationId}
      resourceType="applications"
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
