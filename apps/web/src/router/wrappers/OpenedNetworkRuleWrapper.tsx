import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useNetwork } from 'src/redux/network'

interface OpenedNetworkRuleWrapperProps {
  networkId: string;
}

const OpenedNetworkRuleWrapper = ({ children, networkId }: PropsWithChildren<OpenedNetworkRuleWrapperProps>) => {
  const {
    openedNetworkRule,
    fetchNetworkRuleById,
    resetOpenedNetworkData
  } = useNetwork()

  useEffect(function loadNetworkRule() {
    if (!networkId) {
      navigate('/404')
    } else if (openedNetworkRule.data === null) {
      fetchNetworkRuleById(Number(networkId))
    }
    return function cleanupNetworkRule() {
      resetOpenedNetworkData()
    }
  }, [networkId])

  if (openedNetworkRule.data === null && openedNetworkRule.loading) {
    return (<Loader />)
  }

  return children
}

export default OpenedNetworkRuleWrapper
