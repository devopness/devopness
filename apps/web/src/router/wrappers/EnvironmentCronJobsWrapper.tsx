import React, { PropsWithChildren, useEffect } from 'react'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

import Loader from 'src/app/components/core/Loader'
import { navigate } from '@reach/router'
import { useCronJobs } from 'src/redux/cron-jobs'

interface EnvironmentCronJobsWrapperProps {
  environmentId: string;
}

const EnvironmentCronJobsWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentCronJobsWrapperProps>) => {
  const {
    cronJobs,
    fetchListEnvironmentCronJobs,
    resetCronJobData
  } = useCronJobs()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironmentNetworkRules() {
    if (!environmentId || isNaN(Number(environmentId))) {
      navigate('/404')
    } else if (cronJobs.data === null) {
      const pathCronjobsContext = `/environments/${environmentId}/cronjobs`
      const isCronjobsContext = hookLocation.location.href.includes(pathCronjobsContext)
      if (isCronjobsContext) {
        fetchListEnvironmentCronJobs(Number(environmentId))
      }
    }
    return function cleanupEnvironmentNetworkRules() {
      resetCronJobData()
    }
  }, [hookLocation, environmentId])

  if (cronJobs.data === null) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentCronJobsWrapper
