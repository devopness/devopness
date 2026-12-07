import { VariableDetails } from '@components/Variables/Details'
import { ViewDetailsLoading } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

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
  '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/variables/$variableId/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { variableId, virtualHostId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <VariableDetails
      variableId={variableId}
      resourceId={virtualHostId}
      resourceType="virtual-hosts"
    />
  )
}
