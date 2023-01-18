import { PropsWithChildren, useEffect } from 'react'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

import { useCronJobs } from 'src/redux/cron-jobs'

interface EnvironmentCronJobsWrapperProps {
  environmentId: string
}

const EnvironmentCronJobsWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentCronJobsWrapperProps>) => {
  const { resetCronJobData } = useCronJobs()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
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
