import {
  ActionsContainer,
  getResourceCardAvatar,
  ResourceDataCardList,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { getTextContent } from 'src/utils/getTextContent'

interface PersonalAccessTokensMobileCardsProps {
  tokens: any[]
  isLoading: boolean
  pageCount: number
  pagination: any
  onAdd?: () => void
}

export function PersonalAccessTokensMobileCards({
  tokens,
  isLoading,
  pageCount,
  pagination,
  onAdd,
}: PersonalAccessTokensMobileCardsProps) {
  const cards: ResourceDataCardListItem[] = tokens.map((token) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      token.name
    )

    return {
      itemKey: token.id,
      headerLabel: 'NAME',
      title: getTextContent(token.name),
      prefixNode,
      prefixBackgroundColor,
      items: [
        { label: 'Status', value: token.status },
        { label: 'Expiration', value: token.expires_at },
        { label: 'Revoked At', value: token.revoked_at },
        { label: 'Last Usage', value: token.last_used_at },
        { label: 'Created At', value: token.created_at },
      ],
      viewDetailsHref: `/profile/personal-access-tokens/${token.id}`,
      viewDetailsLinkAs: Link,
      actions:
        token.rotate || token.revoke ? (
          <ActionsContainer>
            {token.rotate}
            {token.revoke}
          </ActionsContainer>
        ) : undefined,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      onAdd={onAdd}
      resourceTypeHumanReadable="Personal Access Token"
    />
  )
}
