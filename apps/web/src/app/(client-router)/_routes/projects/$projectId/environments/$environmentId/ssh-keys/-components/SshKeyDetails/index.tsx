import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useSshKey from 'src/services/hooks/sshKey'
import { formatDateTime } from 'src/utils/timeFormatters'

function SshKeyDetails() {
  const { sshKeyId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/',
  })
  const { data: sshKey, isLoading } = useSshKey(sshKeyId)

  const formatDetailsToComponent = (
    sshKey: SdkModels.SshKey | undefined
  ): Details[] => {
    if (!sshKey) return []

    const detailsToComponent: Details[] = [
      {
        label: 'SSH Key',
        items: [
          {
            label: 'Name',
            value: sshKey.name,
          },
          {
            label: 'Fingerprint',
            value: sshKey.fingerprint ?? '-',
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(sshKey.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(sshKey.updated_at),
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !sshKey) {
    return <Loading />
  }

  return <ViewDetails data={formatDetailsToComponent(sshKey)} />
}

export { SshKeyDetails }
