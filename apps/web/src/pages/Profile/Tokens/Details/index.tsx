import { useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { Status } from '../TokenStatus'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useUserToken } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

type DetailsPersonalAccessTokenParams = Pick<
  RouteParams,
  'personalAccessTokenId'
>

function TokenDetails() {
  const { personalAccessTokenId } =
    useParams<DetailsPersonalAccessTokenParams>()

  const { data: token, isLoading } = useUserToken(personalAccessTokenId)

  const tokenDetails = useMemo(() => {
    if (!token) {
      return []
    }

    const sections = [
      {
        label: 'Token',
        items: [
          {
            label: 'Name',
            value: token.name,
          },
          {
            label: 'Status',
            value: <Status status={token.status} />,
          },
        ],
      },
      {
        label: '',
        items: [
          {
            label: 'Created At',
            value: formatDateTime(token.created_at),
          },
          {
            label: 'Last Used At',
            value: formatDateTime(token.last_used_at),
          },
          {
            label: 'Created By',
            value: token.user.name,
          },
        ],
      },
    ]

    const detailsSection = sections[1].items
    const createdByIndex = detailsSection.findIndex(
      (item) => item.label === 'Created By'
    )

    const expiredLabel =
      token.status === SdkModels.ApiTokenStatus.Expired
        ? 'Expired At'
        : 'Expires At'

    if (
      token.status === SdkModels.ApiTokenStatus.Active ||
      token.status === SdkModels.ApiTokenStatus.Expired
    ) {
      detailsSection.splice(createdByIndex, 0, {
        label: expiredLabel,
        value: token.expires_at ? formatDateTime(token.expires_at) : '-',
      })
    } else if (token.status === SdkModels.ApiTokenStatus.Revoked) {
      detailsSection.splice(createdByIndex, 0, {
        label: 'Revoked At',
        value: token.revoked_at ? formatDateTime(token.revoked_at) : '-',
      })
    }

    return sections
  }, [
    token,
  ])

  if (isLoading) {
    return <Loading />
  }

  return <ViewDetails data={tokenDetails} />
}

export { TokenDetails as Details }
