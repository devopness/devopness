import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useCronJobs } from 'src/redux/cron-jobs'

interface OpenedCronJobWrapperProps {
  cronJobId: string
}

const OpenedCronJobWrapper = ({
  children,
  cronJobId,
}: PropsWithChildren<OpenedCronJobWrapperProps>) => {
  const { fetchCronJobsById, resetOpenedCronJobData } = useCronJobs()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!cronJobId || isNaN(Number(cronJobId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/cronjobs/[0-9]+'
        const isCronJobContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isCronJobContext) {
          fetchCronJobsById(Number(cronJobId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedCronJobData()
      }
    },
    [
      hookLocation,
      cronJobId,
    ]
  )

  return children
}

export default OpenedCronJobWrapper
