import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ApiTokenForm } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Project API Token Add - Devopness',
      name: 'description',
      content: 'Add new project API token.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/api-tokens/add/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId } = Route.useParams()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <ApiTokenForm projectId={projectId} />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
