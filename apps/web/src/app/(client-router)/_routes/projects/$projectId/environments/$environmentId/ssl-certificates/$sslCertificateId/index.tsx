import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { SslCertificateDetails } from '../-components/SslCertificateDetails'

const headMetadata = {
  meta: [
    {
      title: 'SSL Certificate Details - Devopness',
      name: 'description',
      content: 'View your SSL certificate details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/ssl-certificates/$sslCertificateId/'
)({
  params: { parse: parseParams },
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <SslCertificateDetails />
  },
  head: () => headMetadata,
})
