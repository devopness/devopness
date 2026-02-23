import { createFileRoute } from '@tanstack/react-router'
import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { DeploymentsSummary } from '../../-components/DeploymentsSummary'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/deployments/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) return <ViewDetailsLoading />

    return <DeploymentsSummary />
  },
  head: () => ({
    meta: [
      { title: 'Application Deployments - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
