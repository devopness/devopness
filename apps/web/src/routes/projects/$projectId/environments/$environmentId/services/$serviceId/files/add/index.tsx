import { FileForm } from '@components/Files/Form'
import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Add Configuration File - Devopness',
      name: 'description',
      content: 'Add a new configuration file to your service.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/services/$serviceId/files/add/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: { parse: parseParams },
})

function RouteComponent() {
  const { projectId, environmentId, serviceId } = Route.useParams()

  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <FormLoading />
  }

  return (
    <FileForm
      mode="add"
      resourceId={serviceId}
      resourceType="services"
      projectId={projectId}
      environmentId={environmentId}
    />
  )
}
