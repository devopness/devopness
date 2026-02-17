import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentUnarchiveForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Unarchive Environment - Devopness',
      name: 'description',
      content: 'Unarchive your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/unarchive/'
)({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <EnvironmentUnarchiveForm />
}
