import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useSSHKeys } from '../../../app/redux/ssh-keys'
import ViewDetails, { Details, DetailsItemTypes } from '../../../components/ViewDetails'

const SSHKeyss = () => {
  const [sshKeys, setSSHKeys] = useState<Details[]>([])

  const { sshKeyId } = useParams()
  const {
    openedSSHKey,
    fetchSSHKeysById,
    resetOpenedSSHKeyData
  } = useSSHKeys()

  const formatDetailsToComponent = (sshKey: SdkModels.SshKey) => {
    const detailsToComponent: Details[] = [
      {
        category: 'SSH Keys',
        items: [
          { label: 'Name', value: sshKey.name, type: DetailsItemTypes.Text },
          { label: 'Fingerprint', value: sshKey.fingerprint, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: sshKey.updated_at, type: DetailsItemTypes.Date },
          { label: 'Created at', value: sshKey.created_at, type: DetailsItemTypes.Date },
          { label: 'Created by', value: sshKey.created_by_user?.name, type: DetailsItemTypes.Text },
        ]
      },
    ]

    setSSHKeys(detailsToComponent)
  }

  useEffect(() => {
    if (openedSSHKey.data) {
      formatDetailsToComponent(openedSSHKey.data)
    }
  }, [openedSSHKey.data])

  useEffect(() => {
    fetchSSHKeysById(sshKeyId)

    return () => {
      resetOpenedSSHKeyData()
    }
  }, [])

  return (<ViewDetails data={sshKeys} />)
}

export default SSHKeyss
