import { createFileRoute, useParams } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'

import { SubnetRedirect } from '../-components/SubnetRedirect'

const headMetadata = {
  meta: [
    {
      title: 'Subnet Details - Devopness',
      name: 'description',
      content: 'View your subnet details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/subnets/$subnetId/'
)({
  params: { parse: parseParams },
  component: () => {
    const { projectId, environmentId, subnetId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/subnets/$subnetId/',
    })

    return (
      <SubnetRedirect
        projectId={projectId}
        environmentId={environmentId}
        subnetId={subnetId}
      />
    )
  },
  head: () => headMetadata,
})
