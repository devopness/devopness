import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useCronJob from 'src/services/hooks/cronJob'
import { formatDateTime } from 'src/utils/timeFormatters'

function CronJobDetails() {
  const { cronJobId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/',
  })
  const { data: cronJob, isLoading } = useCronJob(cronJobId)

  const formatDetailsToComponent = (
    cronJob: SdkModels.CronJob | undefined
  ): Details[] => {
    if (!cronJob) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Cron Job',
        items: [
          {
            label: 'Name',
            value: cronJob.name ?? '-',
          },
          {
            label: 'Command',
            value: cronJob.command ?? '-',
          },
          {
            label: 'Pattern',
            value: cronJob.pattern_human_readable ?? cronJob.pattern ?? '-',
          },
          {
            label: 'Run As User',
            value: cronJob.run_as_user ?? '-',
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(cronJob.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(cronJob.updated_at),
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !cronJob) {
    return <Loading />
  }

  return <ViewDetails data={formatDetailsToComponent(cronJob)} />
}

export { CronJobDetails }
