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
    if (!cronjobId || isNaN(Number(cronjobId))) {
      navigate('/404')
    } else if (openedCronJob.data === null) {
      const pathCronJobContext = `/cronjobs/${cronjobId}`
      const isCronJobContext = hookLocation.location.href.includes(pathCronJobContext)
      if (isCronJobContext) {
        fetchCronJobsById(Number(cronjobId))
      }
    }
    return function cleanupNetworkRule() {
      resetOpenedCronJobData()
    }
  }, [hookLocation, cronjobId])

  if (openedCronJob.data === null) {
    return (<Loader />)
  }

  return children
}

export default OpenedCronJobWrapper
