import { useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { Status } from '../TokenStatus'
import NavigationLink from 'src/components/NavigationLink'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

type DashboardProjectAPITokenPageParams = Pick<
  RouteParams,
  'projectId' | 'tokenId'
>

function TokenDetails() {
  const { projectId, tokenId } = useParams<DashboardProjectAPITokenPageParams>()

  const { data: token, isLoading } = useProjectAPIToken(int(projectId), tokenId)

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
          {
            label: 'Role',
            value: (
              <NavigationLink
                to={`/projects/${projectId}/roles/${token.role?.id}`}
              >
                {token.role?.name}
              </NavigationLink>
            ),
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
            value: token.project?.created_by_user.name,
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
    projectId,
  ])

  if (isLoading) {
    return <Loading />
  }

  return <ViewDetails data={tokenDetails} />
}

export { TokenDetails as Details }
