import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useProviders } from 'app/redux/providers'
import ViewDetails from '../../../../components/ViewDetails'

const SourceProviderDetails = (props) => {
  const [sourceProviderDetail, setSourceProviderDetail] = useState([])
  const { sourceProviderId } = useParams()

  const { openedProvider, fetchProviderById } = useProviders()

  const formatDetailsToComponent = (sourceProvider) => {
    const detailsToComponent = [
      {
        category: 'Source Provider',
        items: [
          { label: 'Provider', value: sourceProvider.displayable_name, type: 'text' },
          { label: 'User name', value: sourceProvider.provider_user_nickname, type: 'text' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Created at', value: sourceProvider.created_at, type: 'date' },
          { label: 'Updated at', value: sourceProvider.updated_at, type: 'date' },
        ]
      },
    ]

    setSourceProviderDetail(detailsToComponent)
  }

  useEffect(() => {
    if (openedProvider.data) {
      formatDetailsToComponent(openedProvider.data)
    }

    return () => {
      setSourceProviderDetail([])
    }
  }, [openedProvider.data])

  useEffect(() => {
    if (sourceProviderId) {
      fetchProviderById(sourceProviderId)
    }

    return () => {
      setSourceProviderDetail([])
    }
  }, [])

  return (<ViewDetails data={sourceProviderDetail} />)
}

export default SourceProviderDetails
