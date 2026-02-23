import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { VariableForm } from '../../../../-components/VariableForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Variable - Devopness',
      name: 'description',
      content: 'Add a new variable to your application.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/variables/add/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, applicationId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) return <LoadingForm />

  return (
    <VariableForm
      mode="add"
      resourceId={applicationId}
      resourceType="applications"
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
