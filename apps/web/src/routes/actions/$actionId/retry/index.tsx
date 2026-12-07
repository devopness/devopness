import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { ActionRetryForm } from './-components/ActionRetryForm'

export const Route = createFileRoute('/actions/$actionId/retry/')({
  component: () => {
    const { isLoaded } = useAuth()
    const { actionId } = useParams({
      from: '/actions/$actionId/retry/',
    })

    if (!isLoaded) return <FormLoading />

    return <ActionRetryForm actionId={actionId} />
  },
  head: () => ({
    meta: [{ title: 'Retry Action - Devopness' }],
  }),
  params: { parse: parseParams },
})
