import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { FileForm } from '../../../../../-components/FileForm'

const headMetadata = {
  meta: [
    {
      title: 'Edit Configuration File - Devopness',
      name: 'description',
      content: 'Edit your configuration file details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/files/$fileId/edit/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, serviceId, fileId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <FileForm
      mode="edit"
      fileId={fileId}
      resourceId={serviceId}
      resourceType="services"
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
