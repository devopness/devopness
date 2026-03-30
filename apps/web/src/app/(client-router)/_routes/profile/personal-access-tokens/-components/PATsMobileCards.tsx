import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { ActionsContainer } from 'src/components/Resources/ResourceDataCard/styled'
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
  const cards: ResourceDataCardProps[] = tokens.map((token) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      token.name
    )

    return {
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
      actions: token.revoke ? (
        <ActionsContainer>{token.revoke}</ActionsContainer>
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
