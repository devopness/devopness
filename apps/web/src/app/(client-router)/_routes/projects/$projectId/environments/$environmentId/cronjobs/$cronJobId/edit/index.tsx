import { createFileRoute, useParams } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CronJobForm } from '../../-components/CronJobForm'

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/edit/'
)({
  component: () => {
    const { isLoaded } = useAuth()
    const { projectId, environmentId, cronJobId } = useParams({
      from: '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/edit/',
    })

    if (!isLoaded) return <LoadingForm />

    return (
      <CronJobForm
        projectId={projectId}
        environmentId={environmentId}
        cronJobId={cronJobId}
        mode="edit"
      />
    )
  },
  head: () => ({
    meta: [
      { title: 'Edit Cron Job - Devopness' },
    ],
  }),
  params: { parse: parseParams },
})
