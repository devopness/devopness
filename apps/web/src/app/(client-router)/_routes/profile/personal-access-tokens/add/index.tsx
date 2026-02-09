import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/app/_components/LoadingForm'
import { useAuth } from 'src/services/clerk/auth'

import { NewTokenForm } from './-components/AddNewTokenForm'

const headMetadata = {
  meta: [
    {
      title: 'Add New Personal Access Tokens - Devopness',
      name: 'description',
      content: 'Create a new personal access token on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/profile/personal-access-tokens/add/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <NewTokenForm />
  },
  head: () => headMetadata,
})
