import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useNetwork } from 'app/redux/network'
import ViewDetails from '../../../../components/ViewDetails'

const NetworkDetails = () => {
  const [networkRule, setNetworkRule] = useState([])
  const { networkId } = useParams()

  const { fetchNetworkRulesById, openedNetworkRule } = useNetwork()

  const formatDetailsToComponent = (network) => {
    const detailsToComponent = [
      {
        category: 'Network Rule',
        items: [
          { label: 'Name', value: network.name, type: 'text' },
          { label: 'Port', value: network.port_from, type: 'text' },
          { label: 'IP', value: network.ip_address_from, type: 'text' },
          { label: 'Protocol', value: network.protocol, type: 'text' },
          { label: 'Network traffic type', value: network.type, type: 'text' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Created at', value: network.created_at, type: 'date' },
          { label: 'Created by', value: network.created_by_user.email, type: 'text' },
        ]
      },
    ]

    setNetworkRule(detailsToComponent)
  }

  useEffect(() => {
    if (openedNetworkRule.data) {
      formatDetailsToComponent(openedNetworkRule.data)
    }

    return () => {
      setNetworkRule([])
    }
  }, [openedNetworkRule.data])

  useEffect(() => {
    fetchNetworkRulesById(networkId)

    return () => {
      setNetworkRule([])
    }
  }, [])

  return (<ViewDetails data={networkRule} />)
}

export default NetworkDetails
