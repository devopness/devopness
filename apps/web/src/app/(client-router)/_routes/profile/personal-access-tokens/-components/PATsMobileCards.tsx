import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { ActionsContainer } from 'src/components/Resources/ResourceDataCard/styled'
import { getMiniCardBackground } from 'src/helpers/theme'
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
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = tokens.map((token) => {
    const titleText = getTextContent(token.name)
    const nameHash = titleText
      .split('')
      .reduce((sum: number, char: string) => sum + char.charCodeAt(0), 0)

    return {
      title: titleText,
      headerLabel: 'NAME',
      prefixNode: titleText.charAt(0).toUpperCase(),
      prefixBackgroundColor: getMiniCardBackground(nameHash),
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
