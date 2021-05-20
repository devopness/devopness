import React, { useCallback, useEffect, useState } from 'react'
import { useCloudProviders } from 'src/redux/cloud-providers'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import ViewDetails, {
  Details,
  DetailsItemTypes,
} from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'

import { useNotifications } from 'src/hooks/notification'

const CloudProviderDetails = () => {
  const [credentialDetails, setCredentialDetails] = useState<Details[]>([])

  const { credentials, openedCredential } = useCloudProviders()

  const { notifySuccess, notifyError } = useNotifications()

  const formatDetailsToComponent = useCallback(
    (credential: SdkModels.Credential) => {
      const detailsToComponent: Details[] = [
        {
          category: 'Cloud Provider',
          items: [
            {
              label: 'Provider',
              value: credential.provider?.name,
              type: DetailsItemTypes.Text,
            },
            {
              label: 'Name',
              value: credential.name,
              type: DetailsItemTypes.Text,
            },
          ],
        },
        {
          category: 'Details',
          items: [
            {
              label: 'Created at',
              value: credential.created_at,
              type: DetailsItemTypes.Date,
            },
            {
              label: 'Updated at',
              value: credential.updated_at,
              type: DetailsItemTypes.Date,
            },
          ],
        },
      ]

      setCredentialDetails(detailsToComponent)
    },
    []
  )

  useEffect(() => {
    if (credentials.success) {
      notifySuccess(credentials.success)
    } else if (credentials.error) {
      notifyError(credentials.error)
      navigate(`/profile/cloud-providers/`)
    }
  }, [credentials.success, credentials.error])

  useEffect(() => {
    if (openedCredential.data) {
      formatDetailsToComponent(openedCredential.data)
    }
  }, [openedCredential.data, formatDetailsToComponent])

  return (
    <>
      {openedCredential.loading && <Loading />}
      {!openedCredential.loading && <ViewDetails data={credentialDetails} />}
    </>
  )
}

export default CloudProviderDetails
