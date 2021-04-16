import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useDaemons } from 'src/app/redux/daemons'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedDaemonWrapperProps {
  daemonId: string
}

const OpenedDaemonWrapper = ({
  children,
  daemonId,
}: PropsWithChildren<OpenedDaemonWrapperProps>) => {
  const { fetchDaemonById, resetOpenedDaemonData } = useDaemons()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadDaemon() {
      if (!daemonId || isNaN(Number(daemonId))) {
        navigate('/404')
      } else {
        const pathDaemonContext = `/daemons/${daemonId}`
        const isDaemonContext = hookLocation.location.href.includes(
          pathDaemonContext
        )
        if (isDaemonContext) {
          fetchDaemonById(Number(daemonId))
        }
      }
      return function cleanupDaemon() {
        resetOpenedDaemonData()
      }
    },
    [hookLocation, daemonId]
  )

  return children
}

export default OpenedDaemonWrapper
