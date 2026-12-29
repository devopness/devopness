import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { RunCommandForm } from '../../-components/RunCommandForm'

const headMetadata = {
  meta: [
    {
      title: 'Run Command - Devopness',
      name: 'description',
      content: 'Run a non-interactive command on a server.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/servers/$serverId/run-command/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { projectId, environmentId, serverId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/$serverId/run-command/',
  })

  if (!isLoaded) return <FormLoading />

  return (
    <RunCommandForm
      serverId={Number(serverId)}
      resourceDetailsUrl={`/projects/${projectId}/environments/${environmentId}/servers/${serverId}`}
    />
  )
}
