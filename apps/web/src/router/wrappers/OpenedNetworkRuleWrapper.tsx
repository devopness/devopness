import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useNetwork } from 'src/redux/network'

interface OpenedNetworkRuleWrapperProps {
  networkRuleId: string
}

const OpenedNetworkRuleWrapper = ({
  children,
  networkRuleId,
}: PropsWithChildren<OpenedNetworkRuleWrapperProps>) => {
  const { fetchNetworkRuleById, resetOpenedNetworkData } = useNetwork()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!networkRuleId || isNaN(Number(networkRuleId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/network-rules/[0-9]+'
        const isNetworkContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isNetworkContext) {
          fetchNetworkRuleById(Number(networkRuleId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedNetworkData()
      }
    },
    [
      hookLocation,
      networkRuleId,
    ]
  )

  return children
}

export default OpenedNetworkRuleWrapper
