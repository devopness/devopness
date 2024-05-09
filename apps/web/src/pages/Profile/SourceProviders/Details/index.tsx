import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import useCredential from 'src/services/hooks/sourceProvider'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

function SourceProviderDetails() {
  const { sourceProviderId } = useParams()
  const { sourceProvider, isLoading } = useCredential(int(sourceProviderId))

  const formatDetailsToComponent = (
    sourceProvider: SdkModels.SourceProvider
  ) => [
    {
      label: formatResourceTypePluralToHumanReadable('source-providers'),
      items: [
        {
          label: 'Provider',
          value: sourceProvider.provider_human_readable,
        },
        {
          label: 'User name',
          value: sourceProvider.provider_user_nickname,
        },
      ],
    },
    {
      label: undefined,
      items: [
        {
          label: 'Created at',
          value: formatDateTime(sourceProvider.created_at),
        },
        {
          label: 'Updated at',
          value: formatDateTime(sourceProvider.updated_at),
        },
      ],
    },
  ]

  if (isLoading) return <Loading />

  return (
    <ViewDetails
      data={
        isDefined(sourceProvider)
          ? formatDetailsToComponent(sourceProvider)
          : [
              {
                label:
                  formatResourceTypePluralToHumanReadable('source-providers'),
                items: [],
              },
            ]
      }
    />
  )
}

export default SourceProviderDetails
