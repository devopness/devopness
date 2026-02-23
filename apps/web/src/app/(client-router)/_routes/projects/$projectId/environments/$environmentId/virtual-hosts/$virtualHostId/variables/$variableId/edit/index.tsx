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
  '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/variables/$variableId/edit/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, virtualHostId, variableId } =
    Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) return <LoadingForm />

  return (
    <VariableForm
      mode="edit"
      variableId={variableId}
      resourceId={virtualHostId}
      resourceType="virtual-hosts"
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
