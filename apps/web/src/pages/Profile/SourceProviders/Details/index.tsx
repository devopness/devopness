import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useCredential from 'src/services/hooks/sourceProvider'
import int from 'src/utils/int'

const SourceProviderDetails = () => {
  const [
    sourceProviderDetails,
    setSourceProviderDetails,
  ] = useState<Details[]>([])
  const { sourceProviderId } = useParams()
  const { sourceProvider, isLoading } = useCredential(int(sourceProviderId))

  const formatDetailsToComponent = (
    sourceProvider: SdkModels.SourceProvider
  ) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Source Provider',
        items: [
          {
            label: 'Provider',
            value: sourceProvider.provider_human_readable,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'User name',
            value: sourceProvider.provider_user_nickname,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Created at',
            value: sourceProvider.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Updated at',
            value: sourceProvider.updated_at,
            type: DetailsItemTypes.Date,
          },
        ],
      },
    ]

    setSourceProviderDetails(detailsToComponent)
  }

  useEffect(() => {
    if (sourceProvider) {
      formatDetailsToComponent(sourceProvider)
    }
  }, [
    sourceProvider,
  ])

  return isLoading ? <Loading /> : <ViewDetails data={sourceProviderDetails} />
}

export default SourceProviderDetails
