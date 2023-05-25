import React, { useEffect, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import ViewDetails, {
  Details,
  DetailsItemTypes,
} from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useCronJobs } from 'src/redux/cron-jobs'

const CronJobDetails = () => {
  const [cronJobDetails, setCronJobDetails] = useState<Details[]>([])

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
            value: cronJob.application?.name || '—',
            type: cronJob.application?.name
              ? DetailsItemTypes.Url
              : DetailsItemTypes.Text,
            link: `/projects/${cronJob.project?.id}/environments/${cronJob.environment?.id}/applications/${cronJob.application?.id}`,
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

    setCronJobDetails(detailsToComponent)
  }

  useEffect(() => {
    openedCronJob.data && formatDetailsToComponent(openedCronJob.data)
  }, [openedCronJob.data])

  return (
    <>
      {openedCronJob.loading && <Loading />}
      {!openedCronJob.loading && <ViewDetails data={cronJobDetails} />}
    </>
  )
}

export default CronJobDetails
