import ViewDetailsLoading from '@components/ViewDetails/Loading'
import { createFileRoute } from '@tanstack/react-router'
import { parseParams } from 'src/constants/params'
import { useAuth } from 'src/services/clerk/auth'

import { CronJobDetails } from '../-components/CronJobDetails'

const headMetadata = {
  meta: [
    {
      title: 'Cron Job Details - Devopness',
      name: 'description',
      content: 'View your cron job details.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/'
)({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) {
      return <ViewDetailsLoading />
    }

    return <CronJobDetails />
  },
  head: () => headMetadata,
  params: { parse: parseParams },
})
