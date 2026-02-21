import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { DaemonForm } from '../-components/DaemonForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/daemons/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <DaemonForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Add Daemon - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
