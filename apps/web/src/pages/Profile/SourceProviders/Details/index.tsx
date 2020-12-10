import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { useSourceProviders } from '../../../../redux/source-providers'

import ViewDetails, { Details, DetailsItemTypes } from '../../../../components/ViewDetails'

const SourceProviderDetails = () => {
  const [sourceProviderDetail, setSourceProviderDetail] = useState<Details[]>([])
  const { sourceProviderId } = useParams()

  const {
    openedProvider,
    fetchProviderById,
    resetOpenedProviderData
  } = useSourceProviders()

  const formatDetailsToComponent = (sourceProvider: SdkModels.SourceProvider) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Source Provider',
        items: [
          { label: 'Provider', value: sourceProvider.provider_human_readable, type: DetailsItemTypes.Text },
          { label: 'User name', value: sourceProvider.provider_user_nickname, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Created at', value: sourceProvider.created_at, type: DetailsItemTypes.Date },
          { label: 'Updated at', value: sourceProvider.updated_at, type: DetailsItemTypes.Date },
        ]
      },
    ]

    setSourceProviderDetail(detailsToComponent)
  }

  useEffect(() => {
    if (openedProvider.data) {
      formatDetailsToComponent(openedProvider.data)
    }
  }, [openedProvider.data])

  useEffect(() => {
    if (sourceProviderId) {
      fetchProviderById(sourceProviderId)
    }

    return () => {
      resetOpenedProviderData()
    }
  }, [])

  return (<ViewDetails data={sourceProviderDetail} />)
}

export default SourceProviderDetails
