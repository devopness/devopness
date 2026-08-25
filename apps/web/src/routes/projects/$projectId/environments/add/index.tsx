import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { EnvironmentForm } from '../-components/EnvironmentForm'

const headMetadata = {
  meta: [
    {
      title: 'Project Environment Add - Devopness',
      name: 'description',
      content: 'Add new project environment.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/environments/add/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId } = useParams({
      from: '/projects/$projectId/environments/add/',
    })

    if (!isLoaded) {
      return <FormLoading />
    }

    return (
      <EnvironmentForm
        projectId={projectId}
        mode="add"
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
