import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RoleRemove } from '../../-components/RoleRemove'

const headMetadata = {
  meta: [
    {
      title: 'Remove Role - Devopness',
      name: 'description',
      content: 'Remove a role from the organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/roles/$roleId/remove/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { roleId } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <RoleRemove roleId={roleId} />
}
