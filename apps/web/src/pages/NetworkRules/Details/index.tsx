import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import { textDefinitions } from '../text-definitions'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useNetwork } from 'src/redux/network'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

function NetworkDetails() {
  const [
    networkRuleDetails,
    setNetworkRuleDetails,
  ] = useState<Details[]>([])

  const { openedNetworkRule } = useNetwork()

  const formatDetailsToComponent = (network: SdkModels.NetworkRule) => {
    const detailsToComponent: Details[] = [
      {
        label: 'Network Rule',
        items: [
          {
            label: textDefinitions.name.label,
            value: network.name,
          },
          {
            label: textDefinitions.port.label,
            value: network.port,
          },
          {
            label: textDefinitions.cidrBlock.label,
            value: network.cidr_block,
          },
          {
            label: textDefinitions.protocol.label,
            // This validation is because the API returns 'any' and 'any' should be transformed to 'Any', once 'tcp' and 'udp' should be transformed to 'TCP' and 'UDP'
            // TODO: Once API implement human_readable_protocol, this validation should be removed
            value:
              network.protocol === 'any'
                ? capitalize(network.protocol)
                : network.protocol.toLocaleUpperCase(),
          },
          {
            label: textDefinitions.direction.label,
            value: capitalize(network.direction),
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(network.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(network.created_at),
          },
          {
            label: 'Created by',
            value: network.created_by_user?.name,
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
