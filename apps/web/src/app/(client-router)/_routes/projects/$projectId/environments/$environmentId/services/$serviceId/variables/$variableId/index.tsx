import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { VariableDetails } from '../../../../-components/VariableDetails'

const headMetadata = {
  meta: [
    {
      title: 'Variable Details - Devopness',
      name: 'description',
      content: 'View your variable details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/variables/$variableId/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { variableId, serviceId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <VariableDetails
      variableId={variableId}
      resourceId={serviceId}
      resourceType="services"
    />
  )
}
