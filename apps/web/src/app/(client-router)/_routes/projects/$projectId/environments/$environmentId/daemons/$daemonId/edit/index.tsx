import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { DaemonForm } from '../../-components/DaemonForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/daemons/$daemonId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, daemonId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/daemons/$daemonId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <DaemonForm
        projectId={projectId}
        environmentId={environmentId}
        daemonId={daemonId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit Daemon - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
