import { PropsWithChildren, useEffect } from 'react'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

import { navigate } from '@reach/router'
import { useCronJobs } from 'src/redux/cron-jobs'

interface EnvironmentCronJobsWrapperProps {
  environmentId: string
}

const EnvironmentCronJobsWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentCronJobsWrapperProps>) => {
  const { fetchListEnvironmentCronJobs, resetCronJobData } = useCronJobs()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        navigate('/404')
      } else {
        const pathCronjobsContext = `/environments/${environmentId}/cronjobs`
        const isCronjobsContext = hookLocation.location.href.includes(
          pathCronjobsContext
        )
        if (isCronjobsContext) {
          fetchListEnvironmentCronJobs(Number(environmentId))
        }
      }
      return function cleanupEnvironmentNetworkRules() {
        resetCronJobData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentCronJobsWrapper
