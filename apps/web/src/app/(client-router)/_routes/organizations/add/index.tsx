import { createFileRoute } from '@tanstack/react-router'
import LoadStarship from 'src/app/_components/LoadStarship'
import { useAuth } from 'src/services/clerk/auth'
import { useUser } from 'src/services/hooks/user/user'

import { Form } from './-components/Form'

const headMetadata = {
  meta: [
    {
      title: 'Add Organization - Devopness',
      name: 'description',
      content: 'Create a new organization on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/organizations/add/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { isLoaded: isAuthInitialized } = useAuth()

  const { user: currentUser } = useUser()

  if (!isAuthInitialized || !currentUser) {
    return <LoadStarship />
  }

  return <Form userName={currentUser.name} />
}
