import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RoleDetails } from '../-components/RoleDetails'

const headMetadata = {
  meta: [
    {
      title: 'Organization Role Details - Devopness',
      name: 'description',
      content: 'View your organization role details.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/roles/$roleId/')({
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
    return <ViewDetailsLoading />
  }

  return <RoleDetails roleId={roleId} />
}
