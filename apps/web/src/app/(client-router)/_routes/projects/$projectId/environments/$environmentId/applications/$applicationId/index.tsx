import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApplicationDetails } from '../-components/ApplicationDetails'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) return null

    return <ApplicationDetails />
  },
  head: () => ({
    meta: [
      { title: 'Application Details - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
