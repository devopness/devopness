import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CronJobForm } from '../-components/CronJobForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/add/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/cronjobs/add/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <CronJobForm
        projectId={projectId}
        environmentId={environmentId}
        mode="add"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Add Cron Job - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
