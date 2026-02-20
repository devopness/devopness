import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RoleDetails } from '../-components/RoleDetails'

const headMetadata = {
  meta: [
    {
      title: 'Project Role Details - Devopness',
      name: 'description',
      content: 'View your project role details.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/roles/$roleId/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <RoleDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
