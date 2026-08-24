import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RoleForm } from '../-components/RoleForm'

const headMetadata = {
  meta: [
    {
      title: 'Organization Role Add - Devopness',
      name: 'description',
      content: 'Add a new role to this organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/roles/add/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <RoleForm
      mode="add"
      urlSlug={urlSlug}
    />
  )
}
