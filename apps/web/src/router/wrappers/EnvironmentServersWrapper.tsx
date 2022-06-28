import { PropsWithChildren, useEffect } from 'react'

import { useServers } from 'src/redux/servers'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentServersWrapperProps {
  environmentId: string
}

const EnvironmentServersWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentServersWrapperProps>) => {
  const { resetServersData } = useServers()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupEnvironmentNetworkRules() {
        resetServersData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentServersWrapper
