import React, { useCallback } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import useCredential from 'src/services/hooks/credential'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

interface CloudProviderDetailsParams {
  credentialId: string
}
function CloudProviderDetails({ credentialId }: CloudProviderDetailsParams) {
  const { credential, isLoading } = useCredential(int(credentialId))
  const formatDetailsToComponent = useCallback(
    (credential: SdkModels.Credential) => [
      {
        label: formatResourceTypePluralToHumanReadable('cloud-providers'),
        items: [
          {
            label: 'provider',
            value: credential.cloud_provider?.name,
          },
          {
            label: 'name',
            value: credential.name,
          },
        ],
      },
      {
        label: undefined,
        items: [
          {
            label: 'created at',
            value: formatDateTime(credential.created_at),
          },
          {
            label: 'updated at',
            value: formatDateTime(credential.updated_at),
          },
        ],
      },
    ],
    []
  )

  if (isLoading) return <Loading />

  return (
    <ViewDetails
      data={
        isDefined(credential)
          ? formatDetailsToComponent(credential)
          : [
              {
                label:
                  formatResourceTypePluralToHumanReadable('cloud-providers'),
                items: [],
              },
            ]
      }
    />
  )
}

export default CloudProviderDetails
