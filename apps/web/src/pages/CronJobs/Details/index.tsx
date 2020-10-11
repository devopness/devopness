import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useCronJobs } from '../../../app/redux/cron-jobs'
import ViewDetails, { Details, DetailsItemTypes } from '../../../components/ViewDetails'

const CronJobDetails = () => {
  const [cronJobDetail, setCronJobDetail] = useState<Details[]>([])
  const { cronJobId } = useParams()

  const {
    openedCronJob,
    fetchCronJobsById,
    resetCronJobData
  } = useCronJobs()

  const formatDetailsToComponent = (cronJob: SdkModels.CronJob) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Cron Job',
        items: [
          { label: 'Name', value: cronJob.name, type: DetailsItemTypes.Text },
          { label: 'Command', value: cronJob.command, type: DetailsItemTypes.Text },
          { label: 'Frequency', value: cronJob.pattern_human_readable, type: DetailsItemTypes.Text },
          { label: 'Frequency (pattern)', value: cronJob.pattern, type: DetailsItemTypes.Text },
          { label: 'Run as user', value: cronJob.run_as_user, type: DetailsItemTypes.Text },
          { label: 'Required By', value: cronJob.application?.name || '', type: DetailsItemTypes.Text },
          { label: 'Auto Generated', value: cronJob.auto_generated, type: DetailsItemTypes.Boolean },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: cronJob.updated_at, type: DetailsItemTypes.Date },
          { label: 'Created at', value: cronJob.created_at, type: DetailsItemTypes.Date },
          { label: 'Created by', value: cronJob.created_by_user?.name, type: DetailsItemTypes.Text },
        ]
      },
    ]

    setCronJobDetail(detailsToComponent)
  }

  useEffect(() => {
    if (openedCronJob.data) {
      formatDetailsToComponent(openedCronJob.data)
    }

    return () => {
      setCronJobDetail([])
    }
  }, [openedCronJob.data])

  useEffect(() => {
    resetCronJobData()
    fetchCronJobsById(cronJobId)

    return () => {
      setCronJobDetail([])
    }
  }, [])

  return (<ViewDetails data={cronJobDetail} />)
}

export default CronJobDetails
