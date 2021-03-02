import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from 'src/app/components/core/Loader'

import { useCronJobs } from 'src/app/redux/cron-jobs'

interface EnvironmentCronJobsWrapperProps {
  environmentId: string;
}

const EnvironmentCronJobsWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentCronJobsWrapperProps>) => {
  const {
    cronJobs,
    fetchListEnvironmentCronJobs,
    resetCronJobData
  } = useCronJobs()

  useEffect(function loadEnvironmentNetworkRules() {
    if (!environmentId) {
      navigate('/404')
    } else if (cronJobs.data === null) {
      fetchListEnvironmentCronJobs(Number(environmentId))
    }
    return function cleanupEnvironmentNetworkRules() {
      resetCronJobData()
    }
  }, [environmentId])

  if (cronJobs.data === null || cronJobs.loading) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentCronJobsWrapper
