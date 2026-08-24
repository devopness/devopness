import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SslCertificateForm } from '../-components/SslCertificateForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssl-certificates/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/ssl-certificates/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <SslCertificateForm
        projectId={projectId}
        environmentId={environmentId}
      />
    )
  },
  head: () => ({
    meta: [
      {
        title: 'Add SSL Certificate - Devopness',
      },
    ],
  }),
  params: { parse: parseParams },
})
