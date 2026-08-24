import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RoleForm } from '../../-components/RoleForm'

const headMetadata = {
  meta: [
    {
      title: 'Role Edit - Devopness',
      name: 'description',
      content: 'Edit your role details.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/roles/$roleId/edit/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug, roleId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <RoleForm
      mode="edit"
      urlSlug={urlSlug}
      roleId={roleId}
    />
  )
}
