import { createFileRoute, useParams } from '@tanstack/react-router'
import { FormLoading } from '@devopness/ui-react'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { NetworkRuleForm } from '../../-components/NetworkRuleForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, networkRuleId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/edit/',
    })

    if (!isLoaded) return <FormLoading />

    return (
      <NetworkRuleForm
        projectId={projectId}
        environmentId={environmentId}
        networkRuleId={networkRuleId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [{ title: 'Edit Network Rule - Devopness' }],
  }),
  params: { parse: parseParams },
})
