import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SubnetForm } from '../-components/SubnetForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Subnet - Devopness',
      name: 'description',
      content: 'Add a new subnet to your network.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/networks/$networkId/subnets/add/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, networkId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/networks/$networkId/subnets/add/',
    })

    if (!isLoaded) {
      return <LoadingForm />
    }

    return (
      <SubnetForm
        projectId={projectId}
        environmentId={environmentId}
        networkId={networkId}
      />
    )
  },
  head: () => headMetadata,
})
