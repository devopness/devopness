import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { ProjectForm } from 'src/components/Projects/ProjectForm'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Organization Project Add - Devopness',
      name: 'description',
      content: 'Add a new project to this organization.',
    },
  ],
}

export const Route = createFileRoute('/@{$urlSlug}/projects/add/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { isLoaded } = useAuth()
  const { urlSlug } = Route.useParams()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <ProjectForm urlSlug={urlSlug} />
}
