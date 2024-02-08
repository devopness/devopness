import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { useSSHKeys } from 'src/app/redux/ssh-keys'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

function SSHKeys() {
  const [
    sshKeysDetails,
    setSSHKeysDetails,
  ] = useState<Details[]>([])

  const { openedSSHKey } = useSSHKeys()

  const formatDetailsToComponent = (sshKey: SdkModels.SshKey) => {
    const detailsToComponent: Details[] = [
      {
        label: 'SSH keys',
        items: [
          { label: 'Name', value: sshKey.name },
          {
            label: 'Fingerprint',
            value: sshKey.fingerprint,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(sshKey.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(sshKey.created_at),
          },
          {
            label: 'Created by',
            value: sshKey.created_by_user?.name,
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
