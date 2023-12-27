import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { EMPTY_CONTENT } from 'src/constants/content'

type SubnetProps = {
  subnetId: string
} & RouteComponentProps

function SubnetDetails({ subnetId }: SubnetProps) {
  const { data: subnet, isLoading } = useSubnet(int(subnetId))
  const formatDetailsToComponent = (subnet: SdkModels.Subnet | undefined) => {
    if (!subnet) return []

    const detailsToComponent: Details[] = [
      {
        category: 'Network',
        items: [
          { label: 'Name', value: subnet?.name, type: DetailsItemTypes.Text },
          {
            label: 'Type',
            value: subnet?.type,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Region/Zone',
            value:
              ('zone' in subnet?.provision_input?.settings &&
                subnet?.provision_input?.settings?.zone) ||
              ('region' in subnet?.provision_input?.settings &&
                subnet?.provision_input?.settings?.region) ||
              EMPTY_CONTENT,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'CIDR Block',
            value: subnet?.provision_input?.settings?.cidr_block,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: subnet?.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: subnet?.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: subnet?.created_by_user?.name,
            type: DetailsItemTypes.Text,
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !subnet) return <Loading />

  return (
    <>
      <ViewDetails data={formatDetailsToComponent(subnet)} />
    </>
  )
}

export { SubnetDetails }
