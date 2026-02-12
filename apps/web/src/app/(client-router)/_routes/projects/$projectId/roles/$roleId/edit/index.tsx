import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { RoleForm } from '../../-components/RoleForm'

const headMetadata = {
  meta: [
    {
      title: 'Project Role Edit - Devopness',
      name: 'description',
      content: 'Edit your project role.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/roles/$roleId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <RoleForm />
  },
  head: () => headMetadata,
})
