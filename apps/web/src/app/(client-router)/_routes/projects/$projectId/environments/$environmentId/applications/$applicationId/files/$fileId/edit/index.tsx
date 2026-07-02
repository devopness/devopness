import { FileForm } from '@components/Files/Form'
import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Edit Configuration File - Devopness',
      name: 'description',
      content: 'Edit an application configuration file.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/applications/$applicationId/files/$fileId/edit/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, applicationId, fileId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return (
    <FileForm
      mode="edit"
      fileId={fileId}
      resourceId={applicationId}
      resourceType="applications"
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
