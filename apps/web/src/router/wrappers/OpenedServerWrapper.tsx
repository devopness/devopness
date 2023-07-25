import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useServers } from 'src/redux/servers'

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
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/servers/[0-9]+'
        const isServerContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isServerContext) {
          fetchServerById(Number(serverId))
        }
      }
      return function cleanupEnvironmentNetworkRules() {
        resetOpenedServerData()
      }
    },
    [
      hookLocation,
      serverId,
    ]
  )

  return children
}

export default OpenedServerWrapper
