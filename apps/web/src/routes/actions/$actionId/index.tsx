import { createFileRoute } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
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
      return <FormLoading />
    }

    return <ActionDetails />
  },
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})
