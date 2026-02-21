import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { VirtualHostForm } from '../-components/VirtualHostForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/virtual-hosts/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/virtual-hosts/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <VirtualHostForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Add Virtual Host - Devopness' },
    ],
  }),
  params: {
    parse: parseParams,
  },
})
