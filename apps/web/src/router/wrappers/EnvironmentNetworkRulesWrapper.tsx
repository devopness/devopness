import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useNetwork } from 'src/redux/network'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentNetworkRulesWrapperProps {
  environmentId: string
}

const EnvironmentNetworkRulesWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentNetworkRulesWrapperProps>) => {
  const { fetchListEnvironmentNetworkRules, resetNetworkData } = useNetwork()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        navigate('/404')
      } else {
        const pathNetworksContext = `/environments/${environmentId}/network`
        const isNetworksContext = hookLocation.location.href.includes(
          pathNetworksContext
        )
        if (isNetworksContext) {
          fetchListEnvironmentNetworkRules(Number(environmentId))
        }
      }
      return function cleanupEnvironmentNetworkRules() {
        resetNetworkData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentNetworkRulesWrapper
