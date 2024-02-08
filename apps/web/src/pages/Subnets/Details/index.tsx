import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

type SubnetProps = {
  subnetId: string
} & RouteComponentProps

function SubnetDetails({ subnetId }: SubnetProps) {
  const { data: subnet, isLoading } = useSubnet(int(subnetId))
  const formatDetailsToComponent = (subnet: SdkModels.Subnet | undefined) => {
    if (!subnet) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Network',
        items: [
          { label: 'Name', value: subnet?.name },
          {
            label: 'Type',
            value: subnet?.type,
          },
          {
            label: 'Region/Zone',
            value:
              ('zone' in subnet?.provision_input?.settings &&
                subnet?.provision_input?.settings?.zone) ||
              ('region' in subnet?.provision_input?.settings &&
                subnet?.provision_input?.settings?.region) ||
              EMPTY_CONTENT,
          },
          {
            label: 'CIDR Block',
            value: subnet?.provision_input?.settings?.cidr_block,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(subnet?.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(subnet?.created_at),
          },
          {
            label: 'Created by',
            value: subnet?.created_by_user?.name,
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
