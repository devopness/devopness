import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ActionRetryForm } from './-components/ActionRetryForm'

export const Route = createFileRoute('/actions/$actionId/retry/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { actionId } = useParams({
      from: '/actions/$actionId/retry/',
    })

    if (!isLoaded) return <LoadingForm />

    return <ActionRetryForm actionId={actionId} />
  },
  head: () => ({
    meta: [
      { title: 'Retry Action - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
