import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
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
      return <LoadingForm />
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
