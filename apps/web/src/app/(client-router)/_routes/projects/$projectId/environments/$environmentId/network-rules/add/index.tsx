import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { NetworkRuleForm } from '../-components/NetworkRuleForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/network-rules/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <NetworkRuleForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      {
        title: 'Add Network Rule - Devopness',
        name: 'description',
        content: 'Add a new network rule to your environment.',
      },
    ],
  }),
  params: { parse: parseParams },
})
