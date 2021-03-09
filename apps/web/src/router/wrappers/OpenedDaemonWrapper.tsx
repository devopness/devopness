import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useDaemons } from 'src/app/redux/daemons'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedDaemonWrapperProps {
  daemonId: string;
}

const OpenedDaemonWrapper = ({ children, daemonId }: PropsWithChildren<OpenedDaemonWrapperProps>) => {
  const {
    openedDaemon,
    fetchDaemonById,
    resetOpenedDaemonData
  } = useDaemons()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadDaemon() {
    if (!daemonId || isNaN(Number(daemonId))) {
      navigate('/404')
    } else if (openedDaemon.data === null) {
      const pathDaemonContext = `/daemons/${daemonId}`
      const isDaemonContext = hookLocation.location.href.includes(pathDaemonContext)
      if (isDaemonContext) {
        fetchDaemonById(Number(daemonId))
      }
    }
    return function cleanupDaemon() {
      resetOpenedDaemonData()
    }
  }, [hookLocation, daemonId])

  if (openedDaemon.data === null) {
    return (<Loader />)
  }

  return children
}

export default OpenedDaemonWrapper
