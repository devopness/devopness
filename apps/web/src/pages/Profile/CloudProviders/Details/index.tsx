import React, { useCallback, useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useCredential from 'src/services/hooks/credential'
import int from 'src/utils/int'

interface CloudProviderDetailsParams {
  credentialId: string
}
const CloudProviderDetails = ({ credentialId }: CloudProviderDetailsParams) => {
  const [
    credentialDetails,
    setCredentialDetails,
  ] = useState<Details[]>([])

  const { credential, isLoading } = useCredential(int(credentialId))
  const formatDetailsToComponent = useCallback(
    (credential: SdkModels.Credential) => {
      const detailsToComponent: Details[] = [
        {
          category: 'Cloud Provider',
          items: [
            {
              label: 'Provider',
              value: credential.cloud_provider?.name,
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
    if (credential) {
      formatDetailsToComponent(credential)
    }
  }, [
    credential,
    formatDetailsToComponent,
  ])

  return isLoading ? <Loading /> : <ViewDetails data={credentialDetails} />
}

export default CloudProviderDetails
