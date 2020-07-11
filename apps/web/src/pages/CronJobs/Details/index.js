import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useCronJobs } from 'app/redux/cron-jobs'
import ViewDetails from '../../../components/ViewDetails'

const CronJobDetails = () => {
  const [cronJobDetail, setCronJobDetail] = useState([])
  const { cronJobId } = useParams()

  const {
    openedCronJob,
    fetchCronJobsById,
    resetCronJobData
  } = useCronJobs()

  const formatDetailsToComponent = (cronJobs) => {
    const detailsToComponent = [
      {
        category: 'Cron Job',
        items: [
          { label: 'Name', value: cronJobs.name, type: 'text' },
          { label: 'Command', value: cronJobs.command, type: 'text' },
          { label: 'Frequency', value: cronJobs.pattern_human_readable, type: 'text' },
          { label: 'Frequency (pattern)', value: cronJobs.pattern, type: 'text' },
          { label: 'Run as user', value: cronJobs.run_as_user, type: 'text' },
          { label: 'Auto Generated', value: cronJobs.auto_generated, type: 'bool' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: cronJobs.updated_at, type: 'date' },
          { label: 'Created at', value: cronJobs.created_at, type: 'date' },
          { label: 'Created by', value: cronJobs.created_by_user.email, type: 'text' },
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
    fetchCronJobsById(cronJobId)

    return () => {
      resetCronJobData()
      setCronJobDetail([])
    }
  }, [])

  return (<ViewDetails data={cronJobDetail} />)
}

export default CronJobDetails
