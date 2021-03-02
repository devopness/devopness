import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from 'src/app/components/core/Loader'

import { useCronJobs } from 'src/app/redux/cron-jobs'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedCronJobWrapperProps {
  cronjobId: string;
}

const OpenedCronJobWrapper = ({ children, cronjobId }: PropsWithChildren<OpenedCronJobWrapperProps>) => {
  const {
    openedCronJob,
    fetchCronJobsById,
    resetOpenedCronJobData
  } = useCronJobs()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadNetworkRule() {
    if (!cronjobId) {
      navigate('/404')
    } else if (openedCronJob.data === null) {
      fetchCronJobsById(Number(cronjobId))
    }
    return function cleanupNetworkRule() {
      resetOpenedCronJobData()
    }
  }, [hookLocation, cronjobId])

  if (openedCronJob.data === null || openedCronJob.loading) {
    return (<Loader />)
  }

  return children
}

export default OpenedCronJobWrapper
