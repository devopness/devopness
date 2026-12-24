import { SdkModels } from '@devopness/sdk-js'
import {
  ActionsContainer,
  Button,
  getColor,
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
  TokenStatus,
  Tooltip,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link, useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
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

  const cards: ResourceDataCardListItem[] = tokens.map((token) => {
    const name = token.name ?? 'API Token'
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(name)

    const formattedExpiresAt =
      (token.status === SdkModels.ApiTokenStatus.Active ||
        token.status === SdkModels.ApiTokenStatus.Expired) &&
      token.expires_at
        ? formatDateTime(token.expires_at)
        : '-'

    return {
      itemKey: token.id,
      headerLabel: 'Name',
      title: name,
      prefixNode,
      prefixBackgroundColor,
      items: [
        {
          label: 'Role',
          value: (
            <ViewDetailsContent
              navigationComponent={NavigationLink}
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
          value: <ViewDetailsContent value={formattedExpiresAt} />,
        },
        {
          label: 'Revoked At',
          value: (
            <ViewDetailsContent
              value={token.revoked_at ? formatDateTime(token.revoked_at) : '-'}
            />
          ),
        },
        {
          label: 'Last Usage',
          value: (
            <ViewDetailsContent
              value={
                token.last_used_at ? formatDateTime(token.last_used_at) : '-'
              }
            />
          ),
        },
        {
          label: 'Created At',
          value: (
            <ViewDetailsContent value={formatDateTime(token.created_at)} />
          ),
        },
      ],
      viewDetailsHref: `/projects/${projectId}/api-tokens/${token.id}`,
      viewDetailsLinkAs: Link,
      actions: (
        <ActionsContainer>
          <Tooltip
            title={
              token.status === SdkModels.ApiTokenStatus.Revoked
                ? 'Revoked tokens cannot be rotated'
                : ''
            }
            enterTouchDelay={0}
          >
            <span
              style={{
                display: 'inline-flex',
                cursor:
                  token.status === SdkModels.ApiTokenStatus.Revoked
                    ? 'not-allowed'
                    : 'auto',
              }}
            >
              <Button
                typeSize="medium"
                buttonType="outlinedSecondary"
                icon="key"
                disabled={token.status === SdkModels.ApiTokenStatus.Revoked}
                noPointerEvents={
                  token.status === SdkModels.ApiTokenStatus.Revoked
                }
                onClick={() =>
                  navigate({
                    to: `/projects/${projectId}/api-tokens/${token.id}/rotate`,
                  })
                }
              >
                Rotate
              </Button>
            </span>
          </Tooltip>
          {token.status !== SdkModels.ApiTokenStatus.Revoked && (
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
          )}
        </ActionsContainer>
      ),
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
