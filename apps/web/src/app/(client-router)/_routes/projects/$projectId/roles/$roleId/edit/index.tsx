import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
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
    const { projectId, roleId } = useParams({
      from: '/projects/$projectId/roles/$roleId/edit/',
    })

    if (!isLoaded) {
      return <LoadingForm />
    }

    return (
      <RoleForm
        projectId={projectId}
        roleId={roleId}
        mode="edit"
      />
    )
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
