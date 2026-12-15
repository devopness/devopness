import {
  ActionsContainer,
  getResourceCardAvatar,
  ResourceDataCardList,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { getTextContent } from 'src/utils/getTextContent'

interface ConnectedAppsMobileCardsProps {
  clients: any[]
  isLoading: boolean
  pageCount: number
  pagination: any
}

export function ConnectedAppsMobileCards({
  clients,
  isLoading,
  pageCount,
  pagination,
}: ConnectedAppsMobileCardsProps) {
  const cards: ResourceDataCardListItem[] = clients.map((client) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      client.name
    )

    return {
      itemKey: client.client_id,
      headerLabel: 'NAME',
      title: getTextContent(client.name),
      prefixNode,
      prefixBackgroundColor,
      viewDetailsHref: `/profile/connected-apps/${client.client_id}`,
      viewDetailsLinkAs: Link,
      items: [
        { label: 'Connected At', value: client.connected_at },
        { label: 'Last Connection', value: client.last_connection_at },
        { label: 'Valid Tokens', value: client.valid_tokens_count },
        { label: 'Connection', value: client.connection_active },
      ],
      actions: client.disconnect ? (
        <ActionsContainer>{client.disconnect}</ActionsContainer>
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
      resourceTypeHumanReadable="Connected App"
    />
  )
}
