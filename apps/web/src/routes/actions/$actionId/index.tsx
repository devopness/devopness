import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ActionDetails } from './-components/ActionDetails'

const headMetadata = {
  meta: [
    {
      title: 'Action Details - Devopness',
      name: 'description',
      content: 'View action details.',
    },
  ],
}

export const Route = createFileRoute('/actions/$actionId/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <LoadingForm />
    }

    return <ActionDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
