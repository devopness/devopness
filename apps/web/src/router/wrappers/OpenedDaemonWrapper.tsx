import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import { useDaemons } from 'src/app/redux/daemons'
import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'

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
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/daemons/[0-9]+'
        const isDaemonContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isDaemonContext) {
          fetchDaemonById(Number(daemonId))
        }
      }
      return function cleanupDaemon() {
        resetOpenedDaemonData()
      }
    },
    [
      hookLocation,
      daemonId,
    ]
  )

  return children
}

export default OpenedDaemonWrapper
