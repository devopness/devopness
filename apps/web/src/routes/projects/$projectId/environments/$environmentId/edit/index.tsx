import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentForm } from '../../-components/EnvironmentForm'

const headMetadata = {
  meta: [
    {
      title: 'Project Environment Edit - Devopness',
      name: 'description',
      content: 'Edit your project environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/edit/',
    })

    if (!isLoaded) {
      return <FormLoading />
    }

    return (
      <EnvironmentForm
        projectId={projectId}
        environmentId={environmentId}
        mode="edit"
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
