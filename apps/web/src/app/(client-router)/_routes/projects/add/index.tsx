import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { ProjectForm } from 'src/components/Projects/ProjectForm'
import { useAuth } from 'src/services/clerk/auth'

const headMetadata = {
  meta: [
    {
      title: 'Project Add - Devopness',
      name: 'description',
      content: 'Add a new project.',
    },
  ],
}

export const Route = createFileRoute('/projects/add/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { isLoaded } = useAuth()

  if (!isLoaded) {
    return <LoadingForm />
  }

  return <ProjectForm />
}
