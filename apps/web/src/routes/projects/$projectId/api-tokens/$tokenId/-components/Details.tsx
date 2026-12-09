import { useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  ViewDetailsLoading as Loading,
  ViewDetails,
  TokenStatus,
} from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import useProject from 'src/services/hooks/project'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import { formatDateTime } from 'src/utils/timeFormatters'

function ApiTokenDetails() {
  const { projectId, tokenId } = useParams({
    from: '/projects/$projectId/api-tokens/$tokenId/',
  })

  const { data: project } = useProject(projectId)
  const { data: token, isLoading } = useProjectAPIToken(projectId, tokenId)

  const orgUrlSlug = project?.organization?.url_slug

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
            value: <TokenStatus status={token.status} />,
          },
          {
            label: 'Role',
            value:
              orgUrlSlug && token.role?.id ? (
                <NavigationLink to={`/@${orgUrlSlug}/roles/${token.role.id}`}>
                  {token.role.name}
                </NavigationLink>
              ) : (
                (token.role?.name ?? '-')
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
            value: token.project?.created_by_user?.name ?? '-',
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
  }, [token, orgUrlSlug])

  if (isLoading) {
    return <Loading />
  }

  return (
    <ViewDetails
      navigationComponent={NavigationLink}
      data={tokenDetails}
    />
  )
}

export { ApiTokenDetails }
