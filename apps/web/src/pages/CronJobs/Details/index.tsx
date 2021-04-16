import React, { useEffect, useState } from 'react'
import ViewDetails, {
  Details,
  DetailsItemTypes,
} from 'src/components/ViewDetails'

import { SdkModels } from '@devopness/sdk-js'
import { useCronJobs } from 'src/redux/cron-jobs'

const CronJobDetails = () => {
  const [cronJobDetail, setCronJobDetail] = useState<Details[]>([])

  const { openedCronJob } = useCronJobs()

  const formatDetailsToComponent = (cronJob: SdkModels.CronJob) => {
    const detailsToComponent: Details[] = [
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
          {
            label: 'Required By',
            value: cronJob.application?.name || '',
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

    setCronJobDetail(detailsToComponent)
  }

  useEffect(() => {
    openedCronJob.data && formatDetailsToComponent(openedCronJob.data)
  }, [openedCronJob.data])

  return <ViewDetails data={cronJobDetail} />
}

export default CronJobDetails
