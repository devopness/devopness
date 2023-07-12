import React from 'react'

import path from 'path'

import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useCronJob from 'src/services/hooks/cronJob'
import int from 'src/utils/int'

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
      category: 'Cron Job',
      items: [
        { label: 'Name', value: cronJob.name, type: DetailsItemTypes.Text },
        {
          label: 'Command',
          value: cronJob.command,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Frequency',
          value: cronJob.pattern_human_readable,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Frequency (pattern)',
          value: cronJob.pattern,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Run as user',
          value: cronJob.run_as_user,
          type: DetailsItemTypes.Text,
        },
        cronJob.application
          ? {
              label: 'Required By',
              value: cronJob.application.name,
              type: DetailsItemTypes.Url,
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
              type: DetailsItemTypes.Text,
            },
        {
          label: 'Auto Generated',
          value: cronJob.auto_generated,
          type: DetailsItemTypes.Boolean,
        },
      ],
    },
    {
      category: 'Details',
      items: [
        {
          label: 'Last updated',
          value: cronJob.updated_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Created at',
          value: cronJob.created_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Created by',
          value: cronJob.created_by_user?.name,
          type: DetailsItemTypes.Text,
        },
      ],
    },
  ]

  return <ViewDetails data={cronJobDetailsData} />
}
