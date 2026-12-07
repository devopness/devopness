import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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
    return <FormLoading />
  }

  return (
    <RoleForm
      mode="edit"
      urlSlug={urlSlug}
      roleId={roleId}
    />
  )
}
