import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useNetwork } from 'src/redux/network'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedNetworkRuleWrapperProps {
  networkId: string
}

const OpenedNetworkRuleWrapper = ({
  children,
  networkId,
}: PropsWithChildren<OpenedNetworkRuleWrapperProps>) => {
  const {
    openedNetworkRule,
    fetchNetworkRuleById,
    resetOpenedNetworkData,
  } = useNetwork()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!networkId || isNaN(Number(networkId))) {
        navigate('/404')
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

  if (openedNetworkRule.data === null) {
    return <Loader />
  }

  return children
}

export default OpenedNetworkRuleWrapper
