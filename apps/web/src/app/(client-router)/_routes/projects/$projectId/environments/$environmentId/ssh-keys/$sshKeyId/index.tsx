import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SshKeyDetails } from '../-components/SshKeyDetails'

const headMetadata = {
  meta: [
    {
      title: 'SSH Key Details - Devopness',
      name: 'description',
      content: 'View your SSH key details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <SshKeyDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
