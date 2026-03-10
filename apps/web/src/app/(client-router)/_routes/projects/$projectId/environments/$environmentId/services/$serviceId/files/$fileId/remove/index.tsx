import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ServiceFileRemoveForm } from './-components/RemoveForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/files/$fileId/remove/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, serviceId, fileId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/services/$serviceId/files/$fileId/remove/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <ServiceFileRemoveForm
        projectId={projectId}
        environmentId={environmentId}
        serviceId={serviceId}
        fileId={fileId}
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Remove Configuration File - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
