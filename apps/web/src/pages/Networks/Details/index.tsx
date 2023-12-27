import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import CopyToClipboard from 'src/components/CopyToClipboard'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { useNetwork } from 'src/services/hooks/network/network'
import int from 'src/utils/int'

type NetworkProps = {
  networkId: string
} & RouteComponentProps

function NetworkDetails({ networkId }: NetworkProps) {
  const { data: network, isLoading } = useNetwork(int(networkId))

  const formatDetailsToComponent = (network: SdkModels.Network | undefined) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Network',
        items: [
          { label: 'Name', value: network?.name, type: DetailsItemTypes.Text },
          {
            label: 'Provider',
            value: network?.provider_name_human_readable,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Region',
            value: network?.provision_input.settings.region,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'CIDR Block',
            value:
              network != undefined &&
              'cidr_block' in network?.provision_input.settings ? (
                <CopyToClipboard index="command_cidr">
                  {network?.provision_input.settings.cidr_block}
                </CopyToClipboard>
              ) : (
                EMPTY_CONTENT
              ),
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: network?.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: network?.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: network?.created_by_user?.name,
            type: DetailsItemTypes.Text,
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
