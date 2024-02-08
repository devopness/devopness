import React from 'react'

import path from 'path'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useCronJob from 'src/services/hooks/cronJob'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

interface CronJobDetailsPageProps {
  cronJobId: string
  projectId: string
  environmentId: string
}

export default function CronJobDetails({
  cronJobId,
  projectId,
  environmentId,
}: CronJobDetailsPageProps) {
  const { data: cronJob, isLoading } = useCronJob(int(cronJobId))

  if (isLoading || !cronJob) {
    return <Loading />
  }

  const cronJobDetailsData = [
    {
      label: 'Cron Job',
      items: [
        { label: 'Name', value: cronJob.name },
        {
          label: 'Command',
          value: cronJob.command,
        },
        {
          label: 'Frequency',
          value: cronJob.pattern_human_readable,
        },
        {
          label: 'Frequency (pattern)',
          value: cronJob.pattern,
        },
        {
          label: 'Run as user',
          value: cronJob.run_as_user,
        },
        cronJob.application
          ? {
              label: 'Required By',
              value: cronJob.application.name,

              link: path.join(
                '/',
                'projects',
                projectId,
                'environments',
                environmentId,
                'applications',
                String(cronJob.application.id)
              ),
            }
          : {
              label: 'Required By',
              value: '—',
            },
        {
          label: 'Auto Generated',
          value: cronJob.auto_generated,
        },
      ],
    },
    {
      label: 'Details',
      items: [
        {
          label: 'Last updated',
          value: formatDateTime(cronJob.updated_at),
        },
        {
          label: 'Created at',
          value: formatDateTime(cronJob.created_at),
        },
        {
          label: 'Created by',
          value: cronJob.created_by_user?.name,
        },
      ],
    },
  ]

  return <ViewDetails data={cronJobDetailsData} />
}
