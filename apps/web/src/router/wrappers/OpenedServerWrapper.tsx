import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useServers } from 'src/redux/servers'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedServerWrapperProps {
  serverId: string;
}

const OpenedServerWrapper = ({ children, serverId }: PropsWithChildren<OpenedServerWrapperProps>) => {
  const {
    openedServer,
    fetchServerById,
    resetOpenedServerData
  } = useServers()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironmentNetworkRules() {
    if (!serverId) {
      navigate('/404')
    } else if (openedServer.data === null) {
      fetchServerById(Number(serverId))
    }
    return function cleanupEnvironmentNetworkRules() {
      resetOpenedServerData()
    }
  }, [hookLocation, serverId])

  if (openedServer.data === null && openedServer.loading) {
    return (<Loader />)
  }

  return children
}

export default OpenedServerWrapper
