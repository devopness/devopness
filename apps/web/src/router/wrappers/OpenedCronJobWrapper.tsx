import { PropsWithChildren, useEffect } from 'react'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

import { useCronJobs } from 'src/redux/cron-jobs'

interface OpenedCronJobWrapperProps {
  cronjobId: string
}

const OpenedCronJobWrapper = ({
  children,
  cronjobId,
}: PropsWithChildren<OpenedCronJobWrapperProps>) => {
  const { fetchCronJobsById, resetOpenedCronJobData } = useCronJobs()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!cronjobId || isNaN(Number(cronjobId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/cronjobs/[0-9]+'
        const isCronJobContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isCronJobContext) {
          fetchCronJobsById(Number(cronjobId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedCronJobData()
      }
    },
    [hookLocation, cronjobId]
  )

  return children
}

export default OpenedCronJobWrapper
