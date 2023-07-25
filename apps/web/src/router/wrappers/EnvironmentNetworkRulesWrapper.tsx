import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useNetwork } from 'src/redux/network'

interface EnvironmentNetworkRulesWrapperProps {
  environmentId: string
}

const EnvironmentNetworkRulesWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentNetworkRulesWrapperProps>) => {
  const { resetNetworkData } = useNetwork()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupEnvironmentNetworkRules() {
        resetNetworkData()
      }
    },
    [
      hookLocation,
      environmentId,
    ]
  )

  return children
}

export default EnvironmentNetworkRulesWrapper
