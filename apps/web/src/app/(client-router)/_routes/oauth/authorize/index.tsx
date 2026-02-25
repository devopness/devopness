import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { AuthorizeForm } from './-components/AuthorizeForm'

const headMetadata = {
  meta: [
    {
      title: 'OAuth Authorize - Devopness',
      name: 'description',
      content: 'Authorize an OAuth application.',
    },
  ],
}

export const Route = createFileRoute('/oauth/authorize/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <AuthorizeForm />
  },
  head: () => headMetadata,
})
