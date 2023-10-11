import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import { textDefinitions } from '../text-definitions'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useNetwork } from 'src/redux/network'

function NetworkDetails() {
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
          {
            label: textDefinitions.name.label,
            value: network.name,
            type: DetailsItemTypes.Text,
          },
          {
            label: textDefinitions.port.label,
            value: network.port,
            type: DetailsItemTypes.Text,
          },
          {
            label: textDefinitions.cidrBlock.label,
            value: network.cidr_block,
            type: DetailsItemTypes.Text,
          },
          {
            label: textDefinitions.protocol.label,
            // This validation is because the API returns 'any' and 'any' should be transformed to 'Any', once 'tcp' and 'udp' should be transformed to 'TCP' and 'UDP'
            // TODO: Once API implement human_readable_protocol, this validation should be removed
            value:
              network.protocol === 'any'
                ? capitalize(network.protocol)
                : network.protocol.toLocaleUpperCase(),
            type: DetailsItemTypes.Text,
          },
          {
            label: textDefinitions.direction.label,
            value: capitalize(network.direction),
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
