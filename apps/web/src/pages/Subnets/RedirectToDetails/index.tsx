import React, { memo } from 'react'

import { Redirect } from '@reach/router'
import path from 'path'

import Loading from 'src/components/ViewDetails/Loading'
import { useSubnet } from 'src/services/hooks/subnet'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

type SubnetRedirectToDetailsProps = {
  subnetId: string
}

function RedirectToDetails({
  subnetId,
}: SubnetRedirectToDetailsProps): JSX.Element {
  const { data: subnetData, isLoading, isError } = useSubnet(int(subnetId))

  if (isLoading) return <Loading />

  if (isError || !isDefined(subnetData) || !isDefined(subnetData.network))
    return (
      <Redirect
        noThrow
        to="/404"
      />
    )

  const redirectTo = path.join(
    location.pathname,
    '../..',
    'networks',
    String(subnetData.network.id),
    'subnets',
    String(subnetData.id)
  )

  return (
    <Redirect
      noThrow
      to={redirectTo}
    />
  )
}

const SubnetRedirectToDetails = memo(RedirectToDetails)

export { SubnetRedirectToDetails }
