import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentResources } from './-components/Resources'

const headMetadata = {
  meta: [
    {
      title: 'Project Environment Details - Devopness',
      name: 'description',
      content: 'View your project environment details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return <EnvironmentResources />
}
