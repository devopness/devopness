import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useNetwork } from '../../../app/redux/network'
import ViewDetails, { Details, DetailsItemTypes } from '../../../components/ViewDetails'

const NetworkDetails = () => {
  const [networkRule, setNetworkRule] = useState<Details[]>([])
  const { networkId } = useParams()

  const { fetchNetworkRulesById, openedNetworkRule } = useNetwork()

  const formatDetailsToComponent = (network: SdkModels.NetworkRule) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Network Rule',
        items: [
          { label: 'Name', value: network.name, type: DetailsItemTypes.Text },
          { label: 'Port', value: network.port_from, type: DetailsItemTypes.Text },
          { label: 'IP', value: network.ip_address_from, type: DetailsItemTypes.Text },
          { label: 'Protocol', value: network.protocol, type: DetailsItemTypes.Text },
          { label: 'Network traffic type', value: network.type, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: network.updated_at, type: DetailsItemTypes.Date },
          { label: 'Created at', value: network.created_at, type: DetailsItemTypes.Date },
          { label: 'Created by', value: network.created_by_user?.name, type: DetailsItemTypes.Text },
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

  return <ViewDetails data={networkRule} />
}

export default NetworkDetails
