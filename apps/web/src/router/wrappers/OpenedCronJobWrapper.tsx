import React, { PropsWithChildren, useEffect } from 'react'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

import Loader from 'src/app/components/core/Loader'
import { navigate } from '@reach/router'
import { useCronJobs } from 'src/redux/cron-jobs'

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
