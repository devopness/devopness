import { Container, FormLoading } from '@devopness/ui-react'
import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from 'src/services/clerk/auth'
import { useUser } from 'src/services/hooks/user/user'

import { OrganizationForm } from '../-components/OrganizationForm'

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
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  return (
    <OrganizationForm
      userName={currentUser.name}
      mode="add"
    />
  )
}
