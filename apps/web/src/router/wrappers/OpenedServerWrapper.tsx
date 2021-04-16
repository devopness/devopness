import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useServers } from 'src/redux/servers'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedServerWrapperProps {
  serverId: string
}

const OpenedServerWrapper = ({
  children,
  serverId,
}: PropsWithChildren<OpenedServerWrapperProps>) => {
  const { fetchServerById, resetOpenedServerData } = useServers()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!serverId || isNaN(Number(serverId))) {
        navigate('/404')
      } else {
        const pathServerContext = `/servers/${serverId}`
        const isServerContext = hookLocation.location.href.includes(
          pathServerContext
        )
        if (isServerContext) {
          fetchServerById(Number(serverId))
        }
      }
      return function cleanupEnvironmentNetworkRules() {
        resetOpenedServerData()
      }
    },
    [hookLocation, serverId]
  )

  return children
}

export default OpenedServerWrapper
