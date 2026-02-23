import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { FileDetails } from '../../../../-components/FileDetails'

const headMetadata = {
  meta: [
    {
      title: 'Configuration File Details - Devopness',
      name: 'description',
      content: 'View your configuration file details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/files/$fileId/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { applicationId, fileId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <ViewDetailsLoading />
  }

  return (
    <FileDetails
      fileId={fileId}
      resourceId={applicationId}
      resourceType="applications"
    />
  )
}
