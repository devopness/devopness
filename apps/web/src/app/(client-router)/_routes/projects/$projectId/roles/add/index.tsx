import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { RoleForm } from '../-components/RoleForm'

const headMetadata = {
  meta: [
    {
      title: 'Project Role Add - Devopness',
      name: 'description',
      content: 'Add new project role.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/roles/add/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId } = useParams({
      from: '/projects/$projectId/roles/add/',
    })

    if (!isLoaded) {
      return <LoadingForm />
    }

    return (
      <RoleForm
        projectId={projectId}
        mode="add"
      />
    )
  },
  head: () => headMetadata,
})
