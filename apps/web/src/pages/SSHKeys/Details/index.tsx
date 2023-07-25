import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { useSSHKeys } from 'src/app/redux/ssh-keys'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'

const SSHKeys = () => {
  const [
    sshKeysDetails,
    setSSHKeysDetails,
  ] = useState<Details[]>([])

  const { openedSSHKey } = useSSHKeys()

  const formatDetailsToComponent = (sshKey: SdkModels.SshKey) => {
    const detailsToComponent: Details[] = [
      {
        category: 'SSH keys',
        items: [
          { label: 'Name', value: sshKey.name, type: DetailsItemTypes.Text },
          {
            label: 'Fingerprint',
            value: sshKey.fingerprint,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: sshKey.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: sshKey.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: sshKey.created_by_user?.name,
            type: DetailsItemTypes.Text,
          },
        ],
      },
    ]

    setSSHKeysDetails(detailsToComponent)
  }

  useEffect(() => {
    if (openedSSHKey.data) {
      formatDetailsToComponent(openedSSHKey.data)
    }
  }, [
    openedSSHKey.data,
  ])

  return (
    <>
      {openedSSHKey.loading && <Loading />}
      {!openedSSHKey.loading && <ViewDetails data={sshKeysDetails} />}
    </>
  )
}

export default SSHKeys
