import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useSSHKeys } from 'app/redux/ssh-keys'
import ViewDetails from '../../../components/ViewDetails'

const SSHKeyss = (props) => {
  const [sshKeys, setSSHKeys] = useState([])

  const { sshKeyId } = useParams()
  const {
    fetchSSHKeysById,
    openedSSHKey,
    resetSSHKeysData
  } = useSSHKeys()

  const formatDetailsToComponent = (sshKey) => {
    const detailsToComponent = [
      {
        category: 'SSH Keys',
        items: [
          { label: 'Name', value: sshKey.name, type: 'text' },
          { label: 'Fingerprint', value: sshKey.fingerprint, type: 'text' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: sshKey.updated_at, type: 'date' },
          { label: 'Created at', value: sshKey.created_at, type: 'date' },
          { label: 'Created by', value: sshKey.created_by_user?.name, type: 'text' },
        ]
      },
    ]

    setSSHKeys(detailsToComponent)
  }

  useEffect(() => {
    if (openedSSHKey.data) {
      formatDetailsToComponent(openedSSHKey.data)
    }

    return () => {
      setSSHKeys([])
    }
  }, [openedSSHKey.data])

  useEffect(() => {
    resetSSHKeysData()
    fetchSSHKeysById(sshKeyId)

    return () => {
      setSSHKeys([])
    }
  }, [])

  return (<ViewDetails data={sshKeys} />)
}

export default SSHKeyss
