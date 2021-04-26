import { PropsWithChildren, useEffect } from 'react'

import { useNetwork } from 'src/redux/network'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedNetworkRuleWrapperProps {
  networkId: string
}

const OpenedNetworkRuleWrapper = ({
  children,
  networkId,
}: PropsWithChildren<OpenedNetworkRuleWrapperProps>) => {
  const { fetchNetworkRuleById, resetOpenedNetworkData } = useNetwork()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!networkId || isNaN(Number(networkId))) {
        hookLocation.navigate('/404')
      } else {
        const pathNetworkContext = `/network/${networkId}`
        const isNetworkContext = hookLocation.location.href.includes(
          pathNetworkContext
        )
        if (isNetworkContext) {
          fetchNetworkRuleById(Number(networkId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedNetworkData()
      }
    },
    [hookLocation, networkId]
  )

  return children
}

export default OpenedNetworkRuleWrapper
