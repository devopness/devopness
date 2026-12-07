import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentArchiveForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Archive Environment - Devopness',
      name: 'description',
      content: 'Archive your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/archive/'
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
    return <FormLoading />
  }

  return <EnvironmentArchiveForm />
}
