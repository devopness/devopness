import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useServers } from 'src/redux/servers'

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
    [
      hookLocation,
      environmentId,
    ]
  )

  return children
}

export default EnvironmentServersWrapper
