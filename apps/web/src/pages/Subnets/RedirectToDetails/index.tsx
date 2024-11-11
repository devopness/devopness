import React from 'react'

import { Redirect, useParams } from '@reach/router'

import Loading from 'src/components/ViewDetails/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useSubnet } from 'src/services/hooks/subnet'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

type RedirectToDetailsParams = Pick<RouteParams, 'subnetId'>

function RedirectToDetails() {
  const { subnetId } = useParams<RedirectToDetailsParams>()
  const { data: subnetData, isLoading } = useSubnet(int(subnetId))

  if (isLoading) return <Loading />

  return (
    <Redirect
      noThrow
      to={joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/subnets/:subnetId',
        '../..',
        'networks',
        String(subnetData?.network?.id) as ':networkId',
        'subnets',
        subnetId as ':subnetId',
      ])}
    />
  )
}

export { RedirectToDetails }
