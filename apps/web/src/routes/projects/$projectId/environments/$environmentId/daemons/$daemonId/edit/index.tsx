import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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

    if (!isLoaded) return <FormLoading />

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
    meta: [{ title: 'Edit Daemon - Devopness' }],
  }),
  params: {
    parse: parseParams,
  },
})
