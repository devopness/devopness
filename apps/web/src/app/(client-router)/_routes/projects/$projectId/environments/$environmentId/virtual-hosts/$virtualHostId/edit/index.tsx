import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { VirtualHostForm } from '../../-components/VirtualHostForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, virtualHostId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <VirtualHostForm
        projectId={projectId}
        environmentId={environmentId}
        virtualHostId={virtualHostId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit Virtual Host - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
