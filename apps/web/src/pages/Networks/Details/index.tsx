import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import CopyToClipboard from 'src/components/CopyToClipboard'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { useNetwork } from 'src/services/hooks/network/network'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

type NetworkProps = {
  networkId: string
} & RouteComponentProps

function NetworkDetails({ networkId }: NetworkProps) {
  const { data: network, isLoading } = useNetwork(int(networkId))

  const formatDetailsToComponent = (network: SdkModels.Network | undefined) => {
    const detailsToComponent: Details[] = [
      {
        label: 'Network',
        items: [
          { label: 'Name', value: network?.name },
          {
            label: 'Provider',
            value: network?.provider_name_human_readable,
          },
          {
            label: 'Region',
            value: network?.provision_input.settings.region,
          },
          {
            label: 'CIDR Block',
            value:
              network != undefined &&
              'cidr_block' in network?.provision_input.settings
                ? network?.provision_input.settings.cidr_block
                : EMPTY_CONTENT,
            copyToClipboard: true,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(network?.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(network?.created_at),
          },
          {
            label: 'Created by',
            value: network?.created_by_user?.name,
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !network) return <Loading />

  return (
    <>
      <ViewDetails data={formatDetailsToComponent(network)} />
    </>
  )
}

// eslint-disable-next-line import/no-default-export -- Needs to be default export for React.lazy
export default NetworkDetails
