import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SubnetForm } from '../-components/SubnetForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Subnet - Devopness',
      name: 'description',
      content: 'Add a new subnet to your environment.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/add/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/subnets/add/',
    })

    if (!isLoaded) {
      return <FormLoading />
    }

    return (
      <SubnetForm
        projectId={projectId}
        environmentId={environmentId}
      />
    )
  },
  head: () => headMetadata,
})
