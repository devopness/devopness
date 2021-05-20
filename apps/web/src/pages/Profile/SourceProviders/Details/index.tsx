import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { useSourceProviders } from 'src/redux/source-providers'

import ViewDetails, {
  Details,
  DetailsItemTypes,
} from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'

const SourceProviderDetails = () => {
  const [sourceProviderDetails, setSourceProviderDetails] = useState<Details[]>(
    []
  )
  const { sourceProviderId } = useParams()

  const {
    openedProvider,
    fetchProviderById,
    resetOpenedProviderData,
  } = useSourceProviders()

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

  return (
    <>
      {openedProvider.loading && <Loading />}
      {!openedProvider.loading && <ViewDetails data={sourceProviderDetails} />}
    </>
  )
}

export default SourceProviderDetails
