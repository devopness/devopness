import { SdkModels } from '@devopness/sdk-js'
import { Button, getColor } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { TokenStatus } from 'src/components/TokenStatus'
import { DetailsContent } from 'src/components/ViewDetails'
import { formatDateTime } from 'src/utils/timeFormatters'

interface ApiTokensMobileCardsProps {
  tokens: SdkModels.ApiTokenRelation[]
  projectId: number | string
  isLoading: boolean
  pageCount: number
  pagination: any
  orgUrlSlug?: string
  disabledAdd?: boolean
  disabledAddTooltip?: string
}

export function ApiTokensMobileCards({
  tokens,
  projectId,
  isLoading,
  pageCount,
  pagination,
  orgUrlSlug,
  disabledAdd,
  disabledAddTooltip,
}: ApiTokensMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = tokens.map((token) => {
    const name = token.name ?? 'API Token'
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(name)

    const formattedExpiresAt =
      (token.status === SdkModels.ApiTokenStatus.Active ||
        token.status === SdkModels.ApiTokenStatus.Expired) &&
      token.expires_at
        ? formatDateTime(token.expires_at)
        : '-'

    return {
      headerLabel: 'Name',
      title: name,
      prefixNode,
      prefixBackgroundColor,
      items: [
        {
          label: 'Role',
          value: (
            <DetailsContent
              isResourceUrl
              url={`/@${orgUrlSlug}/roles/${token.role?.id}`}
              value={token.role?.name ?? '-'}
            />
          ),
        },
        {
          label: 'Status',
          value: <TokenStatus status={token.status} />,
        },
        {
          label: 'Expiration',
          value: <DetailsContent value={formattedExpiresAt} />,
        },
        {
          label: 'Revoked At',
          value: (
            <DetailsContent
              value={token.revoked_at ? formatDateTime(token.revoked_at) : '-'}
            />
          ),
        },
        {
          label: 'Last Usage',
          value: (
            <DetailsContent
              value={
                token.last_used_at ? formatDateTime(token.last_used_at) : '-'
              }
            />
          ),
        },
        {
          label: 'Created At',
          value: <DetailsContent value={formatDateTime(token.created_at)} />,
        },
      ],
      viewDetailsHref: `/projects/${projectId}/api-tokens/${token.id}`,
      actions:
        token.status !== 'revoked' ? (
          <Button
            typeSize="medium"
            backgroundColor={getColor('red.500')}
            borderColor={getColor('red.500')}
            onClick={() =>
              navigate({
                to: `/projects/${projectId}/api-tokens/${token.id}/revoke`,
              })
            }
          >
            Revoke
          </Button>
        ) : undefined,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="80px"
      onAdd={() =>
        navigate({
          to: '/projects/$projectId/api-tokens/add',
          params: { projectId: Number(projectId) },
        })
      }
      disabledAdd={disabledAdd}
      disabledAddTooltip={disabledAddTooltip}
      resourceTypeHumanReadable="API Token"
    />
  )
}
