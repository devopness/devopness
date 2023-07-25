import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useNetwork } from 'src/redux/network'

const NetworkDetails = () => {
  const [
    networkRuleDetails,
    setNetworkRuleDetails,
  ] = useState<Details[]>([])

  const { openedNetworkRule } = useNetwork()

  const formatDetailsToComponent = (network: SdkModels.NetworkRule) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Network Rule',
        items: [
          { label: 'Name', value: network.name, type: DetailsItemTypes.Text },
          {
            label: 'Port',
            value: network.port_from,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'IP',
            value: network.ip_address_from,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Protocol',
            value: network.protocol,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Network traffic type',
            value: network.type,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: network.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: network.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: network.created_by_user?.name,
            type: DetailsItemTypes.Text,
          },
        ],
      },
    ]

    setNetworkRuleDetails(detailsToComponent)
  }

  useEffect(() => {
    if (openedNetworkRule.data) {
      formatDetailsToComponent(openedNetworkRule.data)
    }
  }, [
    openedNetworkRule.data,
  ])

  return (
    <>
      {openedNetworkRule.loading && <Loading />}
      {!openedNetworkRule.loading && <ViewDetails data={networkRuleDetails} />}
    </>
  )
}

export default NetworkDetails
