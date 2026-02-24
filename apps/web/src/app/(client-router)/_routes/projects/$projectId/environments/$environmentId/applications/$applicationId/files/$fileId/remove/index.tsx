import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { ConfigFileRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/files/$fileId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, applicationId, fileId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/files/$fileId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <ConfigFileRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        applicationId={applicationId}
        fileId={fileId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Configuration File - Devopness' },
    ],
  }),
})
