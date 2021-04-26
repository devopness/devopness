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
        const regexContext = 'environments/[0-9]+/network[/]?$'
        const isNetworksContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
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
